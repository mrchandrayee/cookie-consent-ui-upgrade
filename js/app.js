const STORAGE_KEY = "cookie-consent-ui-demo-v1";
const toast = document.getElementById("toast");
const dialog = document.getElementById("preferences-dialog");
const form = document.getElementById("preferences-form");
let toastTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function readConsent() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  } catch {
    return null;
  }
}

function saveConsent(consent) {
  const record = { ...consent, necessary: true, updatedAt: new Date().toISOString() };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  document.body.dataset.cookieConsent = "saved";
  notify("Your cookie preferences have been saved.");
  return record;
}

function openPreferences() {
  const saved = readConsent();
  document.getElementById("analytics").checked = Boolean(saved?.analytics);
  document.getElementById("personalization").checked = Boolean(saved?.personalization);
  document.getElementById("marketing").checked = Boolean(saved?.marketing);
  dialog.showModal();
}

function closeConsentExamples() {
  document.querySelectorAll(".basic-cookie, .premium-cookie").forEach(card => {
    card.classList.add("consent-saved");
  });
}

document.querySelectorAll('[data-consent="accept"]').forEach(button => {
  button.addEventListener("click", () => {
    saveConsent({ analytics: true, personalization: true, marketing: true });
    closeConsentExamples();
  });
});

document.querySelectorAll('[data-consent="decline"]').forEach(button => {
  button.addEventListener("click", () => {
    saveConsent({ analytics: false, personalization: false, marketing: false });
    closeConsentExamples();
  });
});

document.getElementById("manage-preferences").addEventListener("click", openPreferences);

document.getElementById("reject-optional").addEventListener("click", () => {
  saveConsent({ analytics: false, personalization: false, marketing: false });
  dialog.close();
  closeConsentExamples();
});

form.addEventListener("submit", event => {
  event.preventDefault();
  saveConsent({
    analytics: document.getElementById("analytics").checked,
    personalization: document.getElementById("personalization").checked,
    marketing: document.getElementById("marketing").checked
  });
  dialog.close();
  closeConsentExamples();
});

// Demo reset helper: double-click the footer to show the two consent examples again.
document.querySelector("footer").addEventListener("dblclick", () => {
  document.querySelectorAll(".basic-cookie, .premium-cookie").forEach(card => {
    card.classList.remove("consent-saved");
  });
  notify("Demo preview restored. Saved consent remains in browser storage.");
});

const existingConsent = readConsent();
if (existingConsent) {
  notify("Previously saved cookie preferences found.");
}
