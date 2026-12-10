// Stage 1: hosted interface only. No credentials or network requests.
(() => {
  "use strict";
  let initialized = false;
  window.UploadTrope = {
    start() {
      const panel = document.getElementById("uploadTropePanel");
      const files = document.getElementById("uploadTropeFiles");
      const status = document.getElementById("uploadTropeStatus");
      if (!panel || !files || !status) return;
      const update = () => {
        status.textContent = files.files.length
          ? `${files.files.length} file(s) selected. Upload is not enabled in Stage 1.`
          : "Interface ready. Select local JSON files to test file selection.";
      };
      if (!initialized) { files.addEventListener("change", update); initialized = true; }
      panel.classList.add("visible");
      update();
    }
  };
})();
