"use strict";

const copyButton = document.getElementById("copy");
const citation = document.querySelector("#bibtex code");
copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copyButton.textContent = "Copied";
  } catch {
    window.getSelection().selectAllChildren(citation);
    copyButton.textContent = "Selected for manual copy";
  }
  setTimeout(() => { copyButton.textContent = "Copy BibTeX"; }, 2500);
});

renderMathInElement(document.getElementById("main"), {
  delimiters: [
    { left: "\\[", right: "\\]", display: true },
    { left: "\\(", right: "\\)", display: false }
  ]
});
