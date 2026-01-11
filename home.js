document.addEventListener("DOMContentLoaded", () => {
  // Seleciona todos os links de navegação que apontam para IDs na página
  const smoothScrollLinks = document.querySelectorAll(
    'header nav a[href^="#"], .btn-cta[href^="#"]'
  );

  // Itera sobre os links e adiciona o listener de clique
  smoothScrollLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault(); // Impede o comportamento de âncora padrão

      const targetId = this.getAttribute("href"); // Pega o ID (#inicio, #features, etc.)

      // Certifica-se de que o targetId não é apenas '#' e que o elemento existe
      if (targetId && targetId !== "#") {
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
          // Obtém a altura do cabeçalho fixo para subtrair
          // Isso garante que a seção não fique escondida atrás do cabeçalho
          const headerHeight = document.querySelector("header").offsetHeight;

          window.scrollTo({
            top: targetElement.offsetTop - headerHeight, // Rola para o topo do elemento menos a altura do cabeçalho
            behavior: "smooth", // Ativa a animação suave
          });
        }
      }
    });
  });
});

const btnLogin = document.getElementById("btnLogin");
const modalLogin = document.getElementById("modalLogin");
const fecharLogin = document.querySelector(".fecharLogin");

btnLogin.addEventListener("click", () => {
  modalLogin.classList.add("visivel");
});

fecharLogin.addEventListener("click", () => {
  modalLogin.classList.remove("visivel");
});

window.addEventListener("click", (event) => {
  if (event.target === modal) {
    modalLogin.classList.remove("visivel");
  }
});
const btnRegistro = document.getElementById("btnRegistro");
const modalRegistro = document.getElementById("modalRegistro");
const fecharRegistro = document.querySelector(".fecharRegistro");

btnRegistro.addEventListener("click", () => {
  modalRegistro.classList.add("visivel");
});

fecharRegistro.addEventListener("click", () => {
  modalRegistro.classList.remove("visivel");
});

window.addEventListener("click", (event) => {
  if (event.target === modal) {
    modalRegistro.classList.remove("visivel");
  }
});

// Função genérica para qualquer campo de senha
function ativarToggleSenha(inputId, toggleId) {
    const input = document.getElementById(inputId);
    const toggle = document.getElementById(toggleId);

    toggle.addEventListener("click", () => {
        if (input.type === "password") {
            input.type = "text";
            toggle.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            input.type = "password";
            toggle.classList.replace("fa-eye-slash", "fa-eye");
        }
    });
}

// Login
ativarToggleSenha("loginSenha", "toggleLoginSenha");

// Registro
ativarToggleSenha("regSenha", "toggleRegSenha");
ativarToggleSenha("regSenha2", "toggleRegSenha2");


