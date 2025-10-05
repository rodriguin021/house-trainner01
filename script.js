function saibaMais() {
  alert("Venha nos visitar e ganhe uma aula experimental gratuita!");
}

function enviarFormulario(event) {
  event.preventDefault();
  alert("Mensagem enviada com sucesso! Entraremos em contato em breve.");
}

function toggleMenu() {
  const menu = document.getElementById("menu");
  if (menu.style.display === "flex") {
    menu.style.display = "none";
  } else {
    menu.style.display = "flex";
  }
}
