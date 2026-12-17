
/*
 * auth.js
 * Responsabilidade: controlar a autenticação dos usuários.
 */

// Aguarda o carregamento completo do HTML.
document.addEventListener("DOMContentLoaded", function () {

    // Recupera o formulário de login.
    const formularioLogin = document.getElementById("login-form");

    // Verifica se o formulário existe na página.
    if (!formularioLogin) {
        return;
    }

    // Captura o evento de envio do formulário.
    formularioLogin.addEventListener("submit", async function (evento) {

        // Impede o recarregamento da página.
        evento.preventDefault();

        // Recupera os valores digitados pelo usuário.
        const login = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;

        // Recupera o elemento responsável pelas mensagens.
        const mensagem = document.getElementById("login-message");

        try {

            // Envia as credenciais para o backend.
            const dados = await requisicaoAPI("/usuario/login", {
                method: "POST",
                body: JSON.stringify({
                    login: login,
                    senha: senha
                })
            });

            // Verifica se o backend retornou o token.
            if (!dados || !dados.token) {
                throw new Error("O servidor não retornou o token de autenticação.");
            }

            // Armazena o token JWT no navegador.
            localStorage.setItem("token", dados.token);

            // Armazena os dados básicos do usuário.
            localStorage.setItem("usuario", JSON.stringify({
                idUsuario: dados.idUsuario,
                login: dados.login,
                funcao: dados.funcao
            }));

            // Informa que o login foi realizado.
            mensagem.textContent = "Login realizado com sucesso!";

            mensagem.className = "form-message success";

            // Redireciona para o dashboard.
            window.location.href = "links/dashboard.html";

        } catch (erro) {

            // Exibe a mensagem de erro na tela.
            mensagem.textContent = erro.message;

            mensagem.className = "form-message error";

        }

    });

});
