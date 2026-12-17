
/*
 * script.js
 * Responsabilidade: controlar funcionalidades gerais
 * compartilhadas pelas páginas internas do sistema.
 */

// Aguarda o carregamento completo do HTML.
document.addEventListener("DOMContentLoaded", function () {

    // Recupera o token JWT armazenado no navegador.
    const token = localStorage.getItem("token");

    // Recupera os dados do usuário armazenados no navegador.
    const usuarioArmazenado = localStorage.getItem("usuario");

    // Verifica se existe uma sessão armazenada.
    if (!token || !usuarioArmazenado) {

        // Redireciona para a página de login.
        window.location.href = "../index.html";

        return;
    }

    // Converte os dados armazenados em objeto JavaScript.
    let usuario;

    try {

        usuario = JSON.parse(usuarioArmazenado);

    } catch (erro) {

        // Remove dados inválidos da sessão.
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");

        // Retorna o usuário para o login.
        window.location.href = "../index.html";

        return;
    }

    // Recupera o elemento que apresenta o nome do usuário.
    const nomeUsuario = document.getElementById("user-name");

    // Apresenta o login do usuário no cabeçalho.
    if (nomeUsuario) {
        nomeUsuario.textContent = usuario.login;
    }

    // Recupera o botão de encerramento da sessão.
    const botaoSair = document.getElementById("logout-button");

    // Adiciona o evento de clique ao botão.
    if (botaoSair) {

        botaoSair.addEventListener("click", function () {

            // Remove o token JWT do navegador.
            localStorage.removeItem("token");

            // Remove os dados do usuário.
            localStorage.removeItem("usuario");

            // Redireciona para a página de login.
            window.location.href = "../index.html";

        });
    }

});
