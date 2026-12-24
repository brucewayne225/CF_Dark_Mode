(() => {
  const STORAGE_KEY = "cfDarkModeEnabled";
  const toggle = document.getElementById("darkToggle");
  const statusText = document.getElementById("statusText");

  function render(enabled) {
    toggle.checked = enabled;
    statusText.textContent = enabled ? "Enabled" : "Disabled";
  }

  chrome.storage.local.get({ [STORAGE_KEY]: true }, (result) => {
    render(Boolean(result[STORAGE_KEY]));
  });

  toggle.addEventListener("change", () => {
    const enabled = toggle.checked;
    render(enabled);
    chrome.storage.local.set({ [STORAGE_KEY]: enabled });
  });
})();
