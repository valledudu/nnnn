document.addEventListener("DOMContentLoaded", () => {

    const btn = document.querySelector(".language-btn");
    const menu = document.querySelector(".language-menu");
    const options = document.querySelectorAll(".language-option");
    let currentLang = "pt"; // idioma padrão

    // ---- SISTEMA DO DROPDOWN ----
    btn.addEventListener("click", (event) => {
        event.stopPropagation();
        menu.style.display = menu.style.display === "block" ? "none" : "block";
    });

    // Ao clicar em uma opção
    options.forEach(option => {
        option.addEventListener("click", () => {

            const lang = option.dataset.lang; // pega "pt" ou "en"
            currentLang = lang;

            const selectedText = option.innerText.trim();
            const selectedFlag = option.querySelector("img").src;

            btn.querySelector("img").src = selectedFlag;
            btn.querySelector("span.label").innerText = selectedText;

            menu.style.display = "none";

            applyTranslations(lang); // ← AQUI TROCA O IDIOMA
        });
    });

    // Fecha o menu ao clicar fora
    document.addEventListener("click", () => {
        menu.style.display = "none";
    });

    // ---- SISTEMA DE TRADUÇÃO ----

    let translations = {};

    // Carrega o JSON apenas uma vez
    fetch("lang.json")
        .then(response => response.json())
        .then(data => {
            translations = data;
            applyTranslations("pt"); // idioma inicial
        });

    // Função que aplica as traduções
    function applyTranslations(lang) {
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (translations[lang] && translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });
    }

});
