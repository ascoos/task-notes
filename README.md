# ASCOOS Task Notes

![Static Badge](https://img.shields.io/badge/jml-passing-brightgreen?style=for-the-badge&link=https%3A%2F%2Fjml.ascoos.com)
![Static Badge](https://img.shields.io/badge/bootlib-passing-brightgreen?style=for-the-badge&link=https%3A%2F%2Fbootlib.ascoos.com)
![Static Badge](https://img.shields.io/badge/jascoos-passing-brightgreen?style=for-the-badge&link=https%3A%2F%2Fja.ascoos.com)


> 🌐 **Language:** **English** | [Ελληνικά (Greek)](https://github.com/ascoos/task-notes/blob/main/README-EL.md)

**ASCOOS Task Notes** is a lightweight, zero-dependency task and note-keeping web application built to showcase the **ASCOOS frontend ecosystem** (**JML**, **BootLib**, and **jAscoos**) working seamlessly alongside a classic **Pure PHP (5.6 – 8.6)** REST backend with persistent JSON storage.

---

## Key Features

- **Inline JML Architecture (`<jml>...</jml>`)**: Clean, boilerplate-free UI markup rendered client-side via the *Ascoos JML Renderer* extension, paired with native `<head>` asset loading to prevent CORS restrictions.
- **BootLib UI & Modals**: Responsive grid cards, progress bars (`pbw*`), tables, notifications (`bl-ui-notify-*`), and modal dialogs (`bl-modal`) with minimal custom CSS.
- **Modular Browser-Native JavaScript (`jAscoos`)**:
  - `JaAjax` & `JaForms`: Form validation, serialization, and asynchronous `GET`, `POST`, and `DELETE` requests.
  - `JaDevice` & `JaScreen`: Live client platform, language, touch capability, and viewport/DPR detection.
  - `JaNetwork` & `JaPerformance`: Real-time online/offline monitoring and sync latency measurement.
  - `JaClipboard` & `JaStorage`: One-click JSON export to clipboard and local sync state persistence.
- **Immutable Task Notes Workflow**: Designed as an append-and-delete log—notes include a title, detailed comments (`textarea`), status, and progress percentage. Mistakes are never silently edited; delete the entry and record a new one.
- **Persistent JSON Storage (`PHP 5.6 – 8.6`)**: Automatically initializes and manages `data/notes.json` with file locking (`LOCK_EX`), plus a **Clear All** option to wipe the history.

---

## Project Structure

```text
task-notes/
├── index.html          # Standard HTML5 entry point (mobile & extension-free friendly)
├── index.jml           # Native JML entry point (rendered via Ascoos JML Renderer)
├── api.php             # Pure PHP 5.6 - 8.6 REST API & JSON storage handler
├── data/
│   └── notes.json      # Auto-generated persistent JSON history
├── assets/
│   ├── css/
│   │   └── theme.css   # Custom styling layer on top of BootLib
│   └── js/
│       └── app.js      # Application logic powered by jAscoos
├── LICENSE.md          # License (English)
├── LICENSE-EL.md       # License (Greek)
├── README.md           # English documentation
└── README-EL.md        # Greek documentation
```

---

## Quick Start (Web Server Setup)

No Node.js, npm, Composer, or terminal/CLI commands are required.

1. **Deploy to Your Web Server**:
   Download or clone `ascoos/task-notes` and place the folder inside your web server's document root (e.g., `htdocs`, `www`, or `public_html` on Apache, Nginx, LiteSpeed, [**AWES**](https://sourceforge.net/projects/ascoos-web-extended-studio/), XAMPP, WAMP, or Laragon).
2. **Ensure Write Permissions**:
   Make sure PHP has write permissions in the project directory so it can automatically create `data/notes.json`.
3. **Choose Your Entry Point**:
   - **Standard HTML5 (Any Browser / Mobile)**: Open `http://localhost/task-notes/index.html` directly in any desktop or mobile browser.
   - **Native JML (`index.jml`)**: Install **[Ascoos JML Renderer](https://addons.mozilla.org/el/firefox/addon/ascoos-jml-renderer/)** on Firefox (or the [Chrome/Edge build](https://github.com/ascoos/jml/tree/main/browser_extensions/build)) and open `http://localhost/task-notes/index.jml`.

---

## ASCOOS Ecosystem Links

- **JML (JSON-Inspired Markup Language)**: [https://jml.ascoos.com](https://jml.ascoos.com)
- **Ascoos JML Renderer (Firefox Add-on)**: [Mozilla Add-ons](https://addons.mozilla.org/el/firefox/addon/ascoos-jml-renderer/).
    - For **`Chrome`**/**`Edge`** see [JML Browser Extensions](https://github.com/ascoos/jml/tree/main/browser_extensions/build)
- **jAscoos JavaScript Framework**: [https://ja.ascoos.com](https://ja.ascoos.com)
- **BootLib CSS Framework**: [https://bootlib.ascoos.com](https://bootlib.ascoos.com)

---

## License

Released under the **[AGL-F (Ascoos General License - Free Use)](https://github.com/ascoos/task-notes/blob/main/LICENSE.md)** — Created by **Christos Drogidis** · **AlexSoft Software**.
