# ASCOOS Task Notes

![Static Badge](https://img.shields.io/badge/jml-passing-brightgreen?style=for-the-badge&link=https%3A%2F%2Fjml.ascoos.com)
![Static Badge](https://img.shields.io/badge/bootlib-passing-brightgreen?style=for-the-badge&link=https%3A%2F%2Fbootlib.ascoos.com)
![Static Badge](https://img.shields.io/badge/jascoos-passing-brightgreen?style=for-the-badge&link=https%3A%2F%2Fja.ascoos.com)


> 🌐 **Γλώσσα:** [English](https://github.com/ascoos/task-notes/blob/main/README.md) | **Ελληνικά (Greek)**

Το **ASCOOS Task Notes** είναι μια ελαφριά διαδικτυακή εφαρμογή διαχείρισης εργασιών και σημειώσεων χωρίς εξωτερικές εξαρτήσεις, σχεδιασμένη για να αναδείξει στην πράξη το **frontend οικοσύστημα του ASCOOS** (**JML**, **BootLib** και **jAscoos**) σε άμεση συνεργασία με ένα κλασικό **Pure PHP (5.6 – 8.6)** REST backend και μόνιμη αποθήκευση σε JSON.

---

## Βασικά Χαρακτηριστικά

- **Ενσωματωμένη Αρχιτεκτονική JML (`<jml>...</jml>`)**: Καθαρό UI markup χωρίς περιττό HTML boilerplate, το οποίο αποδίδεται client-side μέσω της επέκτασης *Ascoos JML Renderer*, σε συνδυασμό με φόρτωση εξωτερικών πόρων στο `<head>` για αποφυγή περιορισμών CORS.
- **BootLib UI & Modals**: Responsive grid κάρτες, μπάρες προόδου (`pbw*`), πίνακες, ειδοποιήσεις (`bl-ui-notify-*`) και αναδυόμενα παράθυρα διαλόγου (`bl-modal`) με ελάχιστο custom CSS.
- **Αρθρωτή Browser-Native JavaScript (`jAscoos`)**:
  - `JaAjax` & `JaForms`: Επικύρωση φορμών, σειριοποίηση δεδομένων και ασύγχρονα αιτήματα `GET`, `POST` και `DELETE`.
  - `JaDevice` & `JaScreen`: Ζωντανή ανίχνευση πλατφόρμας, γλώσσας, υποστήριξης αφής και ανάλυσης/DPR οθόνης του χρήστη.
  - `JaNetwork` & `JaPerformance`: Παρακολούθηση κατάστασης σύνδεσης (online/offline) σε πραγματικό χρόνο και μέτρηση χρόνου συγχρονισμού.
  - `JaClipboard` & `JaStorage`: Αντιγραφή του πλήρους JSON στο πρόχειρο με ένα κλικ και τοπική αποθήκευση κατάστασης συγχρονισμού.
- **Αμετάβλητη Ροή Εργασίας (Immutable Task Notes)**: Σχεδιασμένο ως ημερολόγιο καταγραφής (προσθήκη και διαγραφή) — κάθε σημείωση περιλαμβάνει τίτλο, αναλυτικά σχόλια (`textarea`), κατάσταση και ποσοστό προόδου. Τα λάθη δεν διορθώνονται σιωπηρά· διαγράφετε την εγγραφή και καταχωρείτε νέα.
- **Μόνιμη Αποθήκευση JSON (`PHP 5.6 – 8.6`)**: Δημιουργεί και διαχειρίζεται αυτόματα το αρχείο `data/notes.json` με κλείδωμα εγγραφής (`LOCK_EX`), καθώς και επιλογή **Clear All** για πλήρη καθαρισμό του ιστορικού.

---

## Δομή Έργου

```text
task-notes/
├── index.html          # Καθαρό HTML5 entry point (για κινητά & browsers χωρίς extension)
├── index.jml           # Εγγενές JML entry point (απόδοση μέσω Ascoos JML Renderer)
├── api.php             # Pure PHP 5.6 - 8.6 REST API & διαχείριση JSON αποθήκευσης
├── data/
│   └── notes.json      # Αυτόματα παραγόμενο μόνιμο ιστορικό JSON
├── assets/
│   ├── css/
│   │   └── theme.css   # Προσαρμοσμένο επίπεδο στυλ πάνω από το BootLib
│   └── js/
│       └── app.js      # Λογική εφαρμογής βασισμένη στο jAscoos
├── LICENSE.md          # Άδεια χρήσης (Αγγλικά)
├── LICENSE-EL.md       # Άδεια χρήσης (Ελληνικά)
├── README.md           # Τεκμηρίωση (Αγγλικά)
└── README-EL.md        # Τεκμηρίωση (Ελληνικά)
```

---

## Γρήγορη Εκκίνηση (Εγκατάσταση σε Web Server)

Δεν απαιτούνται Node.js, npm, Composer ή εντολές τερματικού/CLI.

1. **Ανεβάστε το στον Web Server σας**:
   Κατεβάστε ή κλωνοποιήστε το `ascoos/task-notes` και τοποθετήστε τον φάκελο στον ριζικό κατάλογο του web server σας (π.χ. `htdocs`, `www` ή `public_html` σε Apache, Nginx, LiteSpeed, [**AWES**](https://sourceforge.net/projects/ascoos-web-extended-studio/), XAMPP, WAMP ή Laragon).
2. **Ελέγξτε τα Δικαιώματα Εγγραφής**:
   Βεβαιωθείτε ότι η PHP έχει δικαιώματα εγγραφής στον φάκελο του έργου ώστε να δημιουργήσει αυτόματα το `data/notes.json`.
3. **Επιλέξτε Τρόπο Προβολής**:
   - **Standard HTML5 (Κάθε Browser / Κινητό)**: Ανοίξτε απευθείας το `http://localhost/task-notes/index.html` από οποιονδήποτε desktop ή mobile browser.
   - **Native JML (`index.jml`)**: Εγκαταστήστε το πρόσθετο **[Ascoos JML Renderer](https://addons.mozilla.org/el/firefox/addon/ascoos-jml-renderer/)** στον Firefox (ή την [έκδοση για Chrome/Edge](https://github.com/ascoos/jml/tree/main/browser_extensions/build)) και ανοίξτε το `http://localhost/task-notes/index.jml`.

---

## Σύνδεσμοι Οικοσυστήματος ASCOOS

- **JML (JSON-Inspired Markup Language)**: [https://jml.ascoos.com](https://jml.ascoos.com)
- **Ascoos JML Renderer (Πρόσθετο Firefox)**: [Mozilla Add-ons](https://addons.mozilla.org/el/firefox/addon/ascoos-jml-renderer/).
  - Για **`Chrome`**/**`Edge`** δείτε το [JML Browser Extensions](https://github.com/ascoos/jml/tree/main/browser_extensions/build)
- **jAscoos JavaScript Framework**: [https://ja.ascoos.com](https://ja.ascoos.com)
- **BootLib CSS Framework**: [https://bootlib.ascoos.com](https://bootlib.ascoos.com)

---

## Άδεια Χρήσης

Διατίθεται υπό την άδεια **[AGL-F (Ascoos General License - Free Use)](https://github.com/ascoos/task-notes/blob/main/LICENSE-EL.md)** — Δημιουργήθηκε από τον **Χρήστο Δρογίδη** · **AlexSoft Software**.
