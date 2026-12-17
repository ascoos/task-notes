(function () {
    "use strict";

    function bootAscoosNotes() {
        if (window.__ASCOOS_NOTES_INIT__) {
            return;
        }
        if (typeof window.jAscoos === "undefined" || !document.getElementById("tasks-tbody")) {
            setTimeout(bootAscoosNotes, 100);
            return;
        }

        window.__ASCOOS_NOTES_INIT__ = true;

        var perf = new jAscoos.JaPerformance();
        var ajax = new jAscoos.JaAjax({ timeout: 5000 });
        var device = new jAscoos.JaDevice();
        var screenApi = new jAscoos.JaScreen();
        var network = new jAscoos.JaNetwork();
        var clipboard = new jAscoos.JaClipboard();
        var storage = new jAscoos.JaStorage({ prefix: "ascoos_notes_" });

        var latestExport = {};

        function showNotify(message, type) {
            var box = ja("#notify-box");
            box.removeClass("bl-ui-notify-info-001 bl-ui-notify-success-001 bl-ui-notify-error-001");
            box.addClass("bl-ui-notify-" + type + "-001");
            ja("#notify-text").text(message);
            box.fadeIn(200);
        }

        function openModal() {
            ja("#modal-overlay").addClass("overlay-open");
            ja("#note-modal").addClass("modal-open");
        }

        function closeModal() {
            ja("#modal-overlay").removeClass("overlay-open");
            ja("#note-modal").removeClass("modal-open");
        }

        function loadEnvironmentInfo() {
            var devInfo = device.getDeviceInfo();
            var scrInfo = screenApi.getInfo();
            var dpr = Number((scrInfo.pixelRatio || 1).toFixed(2));

            ja("#dev-platform").text(devInfo.platform || "Unknown");
            ja("#dev-lang").text(devInfo.language || "en");
            ja("#dev-touch").text(devInfo.touch ? "Yes" : "No");
            ja("#dev-screen").text((scrInfo.width || 0) + "x" + (scrInfo.height || 0) + " (DPR: " + dpr + ")");

            ja("#net-status").text(network.isOnline() ? "Online" : "Offline");
            ja("#net-type").text(network.getEffectiveType() || "N/A");
            var downlink = network.getDownlink();
            ja("#net-downlink").text(downlink !== null ? downlink + " Mbps" : "N/A");

            latestExport.environment = { device: devInfo, screen: scrInfo, online: network.isOnline() };
        }

        function fetchNotes() {
            perf.mark("sync_start");

            ajax.get("api.php").then(function (res) {
                var payload = res.data;
                if (!payload || !payload.ok) {
                    return;
                }

                ja("#php-ver").text(payload.server.php_version);
                ja("#php-os").text(payload.server.os);
                ja("#php-mem").text(payload.server.memory_mb + " MB");
                ja("#php-time").text(payload.server.timestamp);

                storage.set("last_sync", payload.server.timestamp);
                latestExport.server = payload.server;
                latestExport.notes = payload.notes;

                var tbody = ja("#tasks-tbody");
                tbody.empty();

                if (!payload.notes || payload.notes.length === 0) {
                    tbody.append("<tr><td colspan='4' class='bl-text-center'>JSON history is empty. Click '+ Add Note' to create one!</td></tr>");
                    perf.mark("sync_end");
                    ja("#perf-time").text(perf.measure("sync_ms", "sync_start", "sync_end").duration.toFixed(2) + " ms");
                    return;
                }
                payload.notes.forEach(function (note) {
                    var fillClass = note.progress >= 80
                        ? "bl-fill-success"
                        : (note.progress >= 40 ? "bl-fill-primary" : "bl-fill-warning");

                    var commentBlock = note.comment
                        ? "<div class='note-comment'>" + note.comment + "</div>"
                        : "";

                    var metaBlock = note.created_at
                        ? "<div class='note-meta'>Saved: " + note.created_at + "</div>"
                        : "";

                    var rowHtml =
                        "<tr>" +
                            "<td><strong>#" + note.id + "</strong></td>" +
                            "<td>" +
                                "<div class='note-title'>" + note.title + "</div>" +
                                commentBlock +
                                metaBlock +
                            "</td>" +
                            "<td>" + note.status + "</td>" +
                            "<td>" +
                                "<div class='progress-wrap'>" +
                                    "<div class='bl-ui-progress " + fillClass + " pbw" + note.progress + "'></div>" +
                                    "<span class='progress-label'>" + note.progress + "%</span>" +
                                    "<button type='button' class='bl-btn bl-btn-red bl-btn-sm' data-delete-id='" + note.id + "' title='Delete Note'>✕</button>" +
                                "</div>" +
                            "</td>" +
                        "</tr>";

                    tbody.append(rowHtml);
                });

                perf.mark("sync_end");
                var measure = perf.measure("sync_ms", "sync_start", "sync_end");
                ja("#perf-time").text(measure.duration.toFixed(2) + " ms");

                showNotify("Loaded " + payload.notes.length + " notes from notes.json (PHP " + payload.server.php_version + ").", "success");
            }).catch(function (err) {
                showNotify("API Error: " + err.message, "error");
            });
        }

        // Modal Controls
        ja("#btn-open-modal").on("click", openModal);
        ja("#btn-close-modal").on("click", closeModal);
        ja("#btn-cancel-modal").on("click", closeModal);
        ja("#modal-overlay").on("click", closeModal);

        // Form Submit (JaForms + JaAjax)
        var formEl = document.getElementById("task-form");
        if (formEl) {
            var jaForm = new jAscoos.JaForms(formEl);

            ja("#task-form").on("submit", function (e) {
                e.preventDefault();
                if (!jaForm.validate({ report: true })) {
                    return;
                }

                var formData = jaForm.toObject();
                ajax.post("api.php", formData).then(function (res) {
                    if (res.data && res.data.ok) {
                        jaForm.reset();
                        closeModal();
                        fetchNotes();
                        showNotify(res.data.message, "success");
                    }
                }).catch(function (err) {
                    showNotify("Save failed: " + err.message, "error");
                });
            });
        }

        // Delete Single Note
        ja("#tasks-tbody").on("click", "[data-delete-id]", function () {
            var noteId = this.getAttribute("data-delete-id");
            ajax.delete("api.php", { params: { id: noteId } }).then(function (res) {
                if (res.data && res.data.ok) {
                    fetchNotes();
                    showNotify(res.data.message, "info");
                }
            }).catch(function (err) {
                showNotify("Delete error: " + err.message, "error");
            });
        });

        // Clear All JSON History
        ja("#btn-clear-all").on("click", function () {
            if (!window.confirm("Clear all task notes from JSON history?")) {
                return;
            }
            ajax.delete("api.php", { params: { action: "clear" } }).then(function (res) {
                if (res.data && res.data.ok) {
                    fetchNotes();
                    showNotify(res.data.message, "info");
                }
            }).catch(function (err) {
                showNotify("Clear error: " + err.message, "error");
            });
        });

        // Refresh & Copy JSON
        ja("#btn-refresh").on("click", function () {
            loadEnvironmentInfo();
            fetchNotes();
        });

        ja("#btn-copy-report").on("click", function () {
            if (!clipboard.isSupported("writeText")) {
                showNotify("Clipboard API not supported.", "error");
                return;
            }
            clipboard.writeText(JSON.stringify(latestExport, null, 2)).then(function () {
                showNotify("Full Notes JSON copied via JaClipboard!", "success");
            }).catch(function (err) {
                showNotify("Clipboard error: " + err.message, "error");
            });
        });

        network.onOnline(function () {
            loadEnvironmentInfo();
            showNotify("Back online!", "success");
        });

        network.onOffline(function () {
            loadEnvironmentInfo();
            showNotify("You are offline.", "error");
        });

        loadEnvironmentInfo();
        fetchNotes();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootAscoosNotes);
    } else {
        bootAscoosNotes();
    }
})();
