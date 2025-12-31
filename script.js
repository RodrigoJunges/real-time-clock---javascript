"use strict";

// ===== RELÓGIO EM TEMPO REAL =====
function startTime() {
  const today = new Date();

  let h = today.getHours();
  let m = today.getMinutes();
  let s = today.getSeconds();

  m = checkTime(m);
  s = checkTime(s);

  const clock = document.getElementById("txt");
  if (clock) {
    clock.innerHTML = h + ":" + m + ":" + s;
  }

  setTimeout(startTime, 500);
}

function checkTime(i) {
  return i < 10 ? "0" + i : i;
}

// Inicia o relógio quando a página carregar
document.addEventListener("DOMContentLoaded", startTime);



// ===== COPIAR CÓDIGO =====
document.querySelectorAll(".copy-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const codeId = btn.getAttribute("data-copy");
    const code = document.getElementById(codeId).innerText;

    navigator.clipboard.writeText(code).then(() => {
      btn.innerText = "Copiado!";
      setTimeout(() => {
        btn.innerText = "Copiar";
      }, 1500);
    });
  });
});
