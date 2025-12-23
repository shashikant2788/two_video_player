const original = document.getElementById("videoOriginal");
const spanish = document.getElementById("videoSpanish");

const btnOriginal = document.getElementById("btnOriginal");
const btnSpanish = document.getElementById("btnSpanish");
const btnBoth = document.getElementById("btnBoth");

let bothModeActive = false;
let syncedOnce = false;

btnOriginal.onclick = toggleOriginal;
btnSpanish.onclick = toggleSpanish;
btnBoth.onclick = toggleBoth;

function resetButtons() {
  btnOriginal.textContent = "Play";
  btnSpanish.textContent = "Play";
  btnBoth.textContent = "Play Both";
}

function pauseAll() {
  original.pause();
  spanish.pause();
  bothModeActive = false;
  resetButtons();
}

function toggleOriginal() {
  if (original.paused) {
    spanish.pause();
    original.play();
    bothModeActive = false;
    resetButtons();
    btnOriginal.textContent = "Pause";
  } else {
    original.pause();
    btnOriginal.textContent = "Play";
  }
}

function toggleSpanish() {
  if (spanish.paused) {
    original.pause();
    spanish.play();
    bothModeActive = false;
    resetButtons();
    btnSpanish.textContent = "Pause";
  } else {
    spanish.pause();
    btnSpanish.textContent = "Play";
  }
}

function toggleBoth() {
  if (!bothModeActive) {
    if (!syncedOnce) {
      const t = Math.min(original.currentTime || 0, spanish.currentTime || 0);
      original.currentTime = t;
      spanish.currentTime = t;
      syncedOnce = true;
    }
    original.play();
    spanish.play();
    bothModeActive = true;
    resetButtons();
    btnBoth.textContent = "Pause Both";
    btnOriginal.textContent = "Pause";
    btnSpanish.textContent = "Pause";
  } else {
    pauseAll();
  }
}

function setupDrag(dropZone, video) {
  const progressWrapper = dropZone.querySelector(".progress-wrapper");
  const progressBar = dropZone.querySelector(".progress-bar");

  dropZone.addEventListener("dragover", e => {
    e.preventDefault();
    dropZone.classList.add("dragover");
  });

  dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("dragover");
  });

  dropZone.addEventListener("drop", e => {
    e.preventDefault();
    dropZone.classList.remove("dragover");

    const file = e.dataTransfer.files[0];
    if (!file || file.type !== "video/mp4") return;

    pauseAll();
    syncedOnce = false;

    progressWrapper.style.visibility = "visible";
    progressBar.style.width = "0%";

    const reader = new FileReader();

    reader.onprogress = ev => {
      if (ev.lengthComputable) {
        progressBar.style.width = (ev.loaded / ev.total * 100) + "%";
      }
    };

    reader.onloadend = () => {
      video.src = URL.createObjectURL(file);
      video.load();
      progressBar.style.width = "100%";
      setTimeout(() => {
        progressWrapper.style.visibility = "hidden";
        progressBar.style.width = "0%";
      }, 400);
    };

    reader.readAsArrayBuffer(file);
  });
}

setupDrag(document.getElementById("dropOriginal"), original);
setupDrag(document.getElementById("dropSpanish"), spanish);
