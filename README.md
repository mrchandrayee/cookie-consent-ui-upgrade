# Cookie Consent UI Upgrade

A responsive runnable recreation of the supplied video showing Basic Cookie Consent Popup and Premium Cookie Consent Popup.

## Video elements represented
- Basic popup: cookie icon, “We use cookies.” heading, explanatory text, Allow and Decline buttons.
- Premium popup: cookie illustration, purple-highlighted “cookies.” heading, three benefit items, Allow All, Decline and Manage Preferences.
- HTML/CSS code preview panel inspired by the video.

## Functional behavior
- Allow / Allow All saves consent for all optional categories.
- Decline saves a choice that rejects all optional categories.
- Manage Preferences opens a settings dialog.
- Necessary cookies are always enabled.
- Analytics, Personalization and Marketing can be toggled separately.
- Preferences are saved in browser localStorage.
- The demo does not load third-party analytics, marketing tags, or trackers.
- Double-click the footer to restore the two visual popup examples for another demo.

## Run locally
Open `index.html` directly, or run:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
cookie-consent-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Important implementation note
This is a front-end consent UI demo. It stores the user's preference choices locally but does not automatically block or release external scripts, because no external trackers are included. In a production website, connect the saved consent state to a Consent Management Platform (CMP) or to script-loading controls, and align the categories, legal text, retention and consent behavior with the jurisdictions where the site operates.

## Source fidelity
The video shows the Basic and Premium Cookie Consent Popups. The HTML and CSS panels are visible but small; some source lines cannot be read with confidence. This project recreates the visible structure, copy, design direction and working interactions. It is not represented as a verbatim copy of the original video's source.
