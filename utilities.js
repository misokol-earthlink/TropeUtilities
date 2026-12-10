// Shared Trope Utilities controller.
// Keep utility-specific processing in each utility's own script.
(() => {
  "use strict";

  window.addEventListener("load", () => {
    const splash = document.getElementById("splash-screen");

    if (splash) {
      setTimeout(() => {
        splash.classList.add("fade-out");

        setTimeout(() => {
          window.location.replace("TropeUtilities.html");
        }, 2000);

      }, 5000);

      return;
    }

    initializeUtilitiesPage();
  });

  function initializeUtilitiesPage() {
    const hideUpload = () => document.getElementById("uploadTropePanel")?.classList.remove("visible");
    const uploadButton = document.getElementById("uploadTropeBtn");
    if (uploadButton) uploadButton.addEventListener("click", () => {
      for (const id of ["mergePanel", "audioTimeSlicePanel", "viewLyricsPanel"]) {
        document.getElementById(id)?.classList.remove("visible");
      }
      window.UploadTrope?.start();
    });
    const viewButton = document.getElementById("viewLyricsBtn");
    if (viewButton) viewButton.addEventListener("click", () => {
      hideUpload();
      document.getElementById("mergePanel")?.classList.remove("visible");
      document.getElementById("audioTimeSlicePanel")?.classList.remove("visible");
      window.ViewLyrics?.start();
    });
    const audioButton = document.getElementById("audioTimeSliceBtn");
    if (audioButton) {
      audioButton.addEventListener("click", () => { hideUpload(); window.AudioTimeSlice?.start(); });
    }
    const mergeButton = document.getElementById("mergeLyricsFilesBtn");
    if (mergeButton) {
      mergeButton.addEventListener("click", () => {
        hideUpload();
        if (window.MergeLyrics && typeof window.MergeLyrics.start === "function") {
          document.getElementById("audioTimeSlicePanel")?.classList.remove("visible");
          window.MergeLyrics.start();
        }
      });
    }
  }
})();
