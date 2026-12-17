
/*
 * relatorios.js
 *
 * Responsabilidade:
 * Controlar a página de relatórios.
 *
 * Observação:
 * A API ainda não disponibiliza endpoints
 * para consulta e geração de relatórios.
 */

document.addEventListener("DOMContentLoaded", function () {

    // Elementos da página.
    const formularioRelatorio = document.getElementById("report-filter-form");
    const mensagem = document.getElementById("report-message");
    const estadoVazio = document.getElementById("report-empty-state");
    const resultados = document.getElementById("report-results");

    // Mantém os resultados ocultos enquanto não houver integração.
    if (resultados) {
        resultados.hidden = true;
    }

    // Trata o envio do formulário.
    if (formularioRelatorio) {
        formularioRelatorio.addEventListener("submit", function (evento) {
            evento.preventDefault();

            if (mensagem) {
                mensagem.textContent =
                    "A geração de relatórios estará disponível em uma futura implementação.";

                mensagem.className = "form-message";
            }

            if (estadoVazio) {
                estadoVazio.hidden = false;
                estadoVazio.textContent =
                    "Ainda não existem funcionalidades de consulta de relatórios disponíveis na API.";
            }
        });
    }

});
