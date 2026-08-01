// Shared helpers used across every tool page.

function formatBytes(bytes) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

function readFileAsArrayBuffer(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// Wires a dropzone element + hidden file input together.
// onFiles(fileList) is called whenever files are chosen or dropped.
function wireDropzone(dropzoneEl, inputEl, onFiles) {
  dropzoneEl.addEventListener("click", () => inputEl.click());
  inputEl.addEventListener("change", () => {
    if (inputEl.files.length) onFiles(Array.from(inputEl.files));
  });
  ["dragenter", "dragover"].forEach(evt =>
    dropzoneEl.addEventListener(evt, e => {
      e.preventDefault();
      dropzoneEl.classList.add("drag");
    })
  );
  ["dragleave", "drop"].forEach(evt =>
    dropzoneEl.addEventListener(evt, e => {
      e.preventDefault();
      dropzoneEl.classList.remove("drag");
    })
  );
  dropzoneEl.addEventListener("drop", e => {
    const files = Array.from(e.dataTransfer.files);
    if (files.length) onFiles(files);
  });
}

function setProgress(progressEl, pct) {
  progressEl.classList.add("on");
  progressEl.querySelector(".bar").style.width = pct + "%";
  if (pct >= 100) {
    setTimeout(() => progressEl.classList.remove("on"), 500);
  }
}
