# Final Submission Guide – Assignment 2 (Website UI Redesign)

## 1. Files to Submit

Include the following in your final submission package:

### Application Files (Redesigned Project Root)
- `index.html`
- `src/app.js`
- `src/styles.css`
*(Keep existing Assignment 1 files and `src/components/` intact in the project folder.)*

### Assignment 2 Design & Evaluation Documentation (Project Root)
- `HEURISTIC_EVALUATION.md`
- `MOODBOARD.md`
- `STYLE_GUIDE.md`

### Assignment 2 Submission Folder (`ASSIGNMENT_2_SUBMISSION/`)
- `ASSIGNMENT_2_SUBMISSION/ASSIGNMENT_2_REPORT.md`
- `ASSIGNMENT_2_SUBMISSION/SCREENSHOT_CHECKLIST.md`
- `ASSIGNMENT_2_SUBMISSION/FINAL_SUBMISSION_GUIDE.md`
- `ASSIGNMENT_2_SUBMISSION/screenshots/` *(folder containing your captured mobile & desktop PNG screenshots)*

*(Original Assignment 1 docs—`PROJECT_FOUNDATION.md`, `USER_RESEARCH.md`, `USER_PERSONAS.md`, `USER_FLOWS.md`, `WIREFRAME_PLAN.md`, `DESIGN_THINKING.md`, `TESTING_REPORT.md`, `FINAL_SUBMISSION_GUIDE.md`—remain unmodified in the project root as reference history.)*

---

## 2. How to Capture Screenshots

1. **Start the local server** from `C:\its meeeeee\THIRANEX 1\`:
   ```powershell
   python -m http.server 8080
   ```
2. **Open the app** in Google Chrome or Microsoft Edge at `http://localhost:8080`.
3. **Open Developer Tools** (`F12`) and toggle **Device Toolbar** (`Ctrl + Shift + M`).
4. **Capture Mobile Screenshots (`390 × 844` or `375 × 812`):**
   - Walk through all 7 screens (Login → Dashboard → List → Details → Add → Calendar → Profile).
   - Use DevTools menu (`⋮` → *Capture screenshot*) or Windows Snipping Tool (`Win + Shift + S`).
   - Save each image using the filenames listed in `SCREENSHOT_CHECKLIST.md`.
5. **Capture Desktop Screenshots (`1366 × 768` or `1920 × 1080`):**
   - Switch Device Toolbar to **Responsive** and set width to `1366 × 768` (or close Device Toolbar on a `1366`/`1920` window).
   - Capture all 7 screens again and save them in `ASSIGNMENT_2_SUBMISSION/screenshots/`.

---

## 3. How to Organize the Final ZIP

Once screenshots are saved, organize the folder cleanly before compressing:

```text
THIRANEX 1/
├── index.html
├── src/
│   ├── app.js
│   ├── styles.css
│   ├── index.js                (legacy Assignment 1)
│   └── components/             (legacy Assignment 1)
├── HEURISTIC_EVALUATION.md
├── MOODBOARD.md
├── STYLE_GUIDE.md
├── PROJECT_FOUNDATION.md       (Assignment 1)
├── USER_RESEARCH.md            (Assignment 1)
├── USER_PERSONAS.md            (Assignment 1)
├── USER_FLOWS.md               (Assignment 1)
├── WIREFRAME_PLAN.md           (Assignment 1)
├── DESIGN_THINKING.md          (Assignment 1)
├── TESTING_REPORT.md           (Assignment 1)
├── FINAL_SUBMISSION_GUIDE.md   (Assignment 1)
└── ASSIGNMENT_2_SUBMISSION/
    ├── ASSIGNMENT_2_REPORT.md
    ├── SCREENSHOT_CHECKLIST.md
    ├── FINAL_SUBMISSION_GUIDE.md
    └── screenshots/
        ├── 01_login_mobile.png
        ├── 01_login_desktop.png
        ├── ...
        └── 07_profile_desktop.png
```

Right-click the `THIRANEX 1` folder (or run `Compress-Archive` in PowerShell) to create `Student_Assignment_Manager_Assignment2.zip`.

---

## 4. Final Submission Checklist

- [ ] All 7 screens visually verified in Chrome/Edge at mobile (`390×844` or `375×812`) and desktop (`1366×768` or `1920×1080`).
- [ ] All 14 required screenshots (7 mobile + 7 desktop) captured and saved in `ASSIGNMENT_2_SUBMISSION/screenshots/`.
- [ ] Verified Login → Dashboard → List → Details → Add → Calendar → Profile → Logout flow works with zero console errors.
- [ ] Confirmed `HEURISTIC_EVALUATION.md`, `MOODBOARD.md`, `STYLE_GUIDE.md`, and `ASSIGNMENT_2_SUBMISSION/*` are present.
- [ ] Final `.zip` archive created and tested by extracting to confirm all files are included.
