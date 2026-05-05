const typeEl = document.getElementById("type");
const copyBtn = document.getElementById("copyRun");
const runCmdEl = document.getElementById("runCmd");

const script = [
  "docker compose up --build",
  "open http://localhost:8080",
  "click. log. redirect."
];

let line = 0;
let i = 0;

function tick() {
  const text = script[line];
  typeEl.textContent = text.slice(0, i);
  i++;

  if (i <= text.length) {
    setTimeout(tick, 35);
    return;
  }

  setTimeout(() => {
    i = 0;
    line = (line + 1) % script.length;
    tick();
  }, 850);
}

tick();

copyBtn.addEventListener("click", async () => {
  const text = runCmdEl.textContent.trim();
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = "copied";
    setTimeout(() => (copyBtn.textContent = "copy: docker compose up --build"), 800);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    copyBtn.textContent = "copied";
    setTimeout(() => (copyBtn.textContent = "copy: docker compose up --build"), 800);
  }
});