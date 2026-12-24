(() => {
  const ROOT_CLASS = "cf-dark-mode";
  const STORAGE_KEY = "cfDarkModeEnabled";

  function applyTheme(enabled) {
    const root = document.documentElement;
    if (!root) return;
    if (enabled) {
      root.classList.add(ROOT_CLASS);
    } else {
      root.classList.remove(ROOT_CLASS);
    }
  }

  // Enable immediately at document_start to prevent a white flash.
  applyTheme(true);

  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get({ [STORAGE_KEY]: true }, (result) => {
      applyTheme(Boolean(result[STORAGE_KEY]));
    });

    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName === "local" && Object.prototype.hasOwnProperty.call(changes, STORAGE_KEY)) {
        applyTheme(Boolean(changes[STORAGE_KEY].newValue));
      }
    });
  }
})();
