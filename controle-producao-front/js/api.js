
/*
 * api.js
 * Responsabilidade: centralizar a comunicação
 * entre o frontend e a API Controle de Produção.
 */

// Endereço principal do backend Spring Boot.
const API_URL = "http://localhost:8080";

// Função responsável por realizar requisições HTTP.
async function requisicaoAPI(endpoint, opcoes = {}) {

    /*
    - async: declara uma função assíncrona.
    - await: aguarda a conclusão da operação.
    - fetch(): executa a requisição HTTP.
    */

    try {

        // Recupera o token JWT armazenado no navegador.
        const token = localStorage.getItem("token");

        // Define os cabeçalhos da requisição.
        const headers = {
            "Content-Type": "application/json",
            "Accept": "application/json",
            ...opcoes.headers
        };

        // Adiciona o token JWT quando estiver disponível.
        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }

        // Realiza a requisição para o backend.
        const resposta = await fetch(`${API_URL}${endpoint}`, {
            ...opcoes,
            headers: headers
        });

        // Trata respostas sem conteúdo.
        if (resposta.status === 204) {
            return null;
        }

        // Converte o conteúdo recebido em texto.
        const texto = await resposta.text();

        // Converte o texto em JSON, quando possível.
        let dados = null;

        if (texto) {
            try {
                dados = JSON.parse(texto);
            } catch {
                dados = texto;
            }
        }

        // Verifica se o backend retornou algum erro.
        if (!resposta.ok) {
            throw new Error(
                dados?.mensagem ||
                dados?.message ||
                `Erro HTTP: ${resposta.status}`
            );
        }

        // Retorna os dados recebidos.
        return dados;

    } catch (erro) {

        // Exibe o erro no console do navegador.
        console.error("Erro na comunicação com a API:", erro);

        // Encaminha o erro para quem chamou a função.
        throw erro;
    }
}
