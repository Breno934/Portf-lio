const toggle = document.getElementById("toggleTheme");
const body = document.body;

// Mantém o modo salvo ao recarregar
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  toggle.textContent = "☀️ Modo claro";
}

toggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    toggle.textContent = "☀️ Modo claro";
  } else {
    localStorage.setItem("theme", "light");
    toggle.textContent = "🌙 Modo escuro";
  }
});


const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", () => {
  // Ativa o estado "carregando"
  downloadBtn.classList.add("loading");
  downloadBtn.textContent = "Baixando...";

  // Simula o tempo de download (2 segundos)
  setTimeout(() => {
    const link = document.createElement("a");
    link.href = "assets/Currículo Breno.pdf";
    link.download = "Currículo_Breno_Nogueira.pdf";
    link.click();

    // Volta ao normal
    downloadBtn.classList.remove("loading");
    downloadBtn.textContent = "⬇️ Baixar Currículo";
  }, 2000);
});
