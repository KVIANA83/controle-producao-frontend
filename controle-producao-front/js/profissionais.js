
/*
 * profissionais.js
 *
 * Responsabilidade:
 * Cadastrar e listar profissionais utilizando a API.
 *
 * Endpoints:
 * GET  /profissional
 * POST /profissional
 */

document.addEventListener("DOMContentLoaded", function () {

    // Elementos do formulário.
    const formularioProfissional = document.getElementById("professional-form");
    const campoNome = document.getElementById("professional-name");
    const campoEspecialidade = document.getElementById("professional-specialty");
    const mensagem = document.getElementById("professional-message");

    // Elementos da tabela.
    const tabelaProfissionais = document.getElementById("professionals-table-body");

    // Botão que exibe o formulário.
    const botaoMostrarFormulario = document.getElementById("show-professional-form");

    // Exibe ou oculta o formulário de cadastro.
    if (botaoMostrarFormulario && formularioProfissional) {
        botaoMostrarFormulario.addEventListener("click", function () {
            formularioProfissional.hidden = !formularioProfissional.hidden;
        });
    }

    // Apresenta mensagens de sucesso ou erro.
    function exibirMensagem(texto, tipo) {
        if (!mensagem) return;

        mensagem.textContent = texto;
        mensagem.className = `form-message ${tipo}`;
    }

    // Consulta e apresenta os profissionais cadastrados.
    async function listarProfissionais() {

        if (!tabelaProfissionais) return;

        try {
            const profissionais = await requisicaoAPI("/profissional");

            if (!Array.isArray(profissionais)) {
                throw new Error("A API retornou uma lista inválida de profissionais.");
            }

            // Limpa a tabela antes de inserir os registros atualizados.
            tabelaProfissionais.innerHTML = "";

            // Verifica se existem profissionais cadastrados.
            if (profissionais.length === 0) {
                const linha = document.createElement("tr");
                const coluna = document.createElement("td");

                coluna.colSpan = 3;
                coluna.textContent = "Nenhum profissional cadastrado.";

                linha.appendChild(coluna);
                tabelaProfissionais.appendChild(linha);
                return;
            }

            // Cria uma linha para cada profissional.
            profissionais.forEach(function (profissional) {

                const linha = document.createElement("tr");

                const colunaId = document.createElement("td");
                colunaId.textContent = profissional.idProfissional;

                const colunaNome = document.createElement("td");
                colunaNome.textContent = profissional.nomeProfissional;

                const colunaEspecialidade = document.createElement("td");
                colunaEspecialidade.textContent = profissional.especialidade;

                linha.appendChild(colunaId);
                linha.appendChild(colunaNome);
                linha.appendChild(colunaEspecialidade);

                tabelaProfissionais.appendChild(linha);
            });

        } catch (erro) {
            console.error("Erro ao listar profissionais:", erro);

            tabelaProfissionais.innerHTML = "";

            const linha = document.createElement("tr");
            const coluna = document.createElement("td");

            coluna.colSpan = 3;
            coluna.textContent = "Não foi possível carregar os profissionais.";

            linha.appendChild(coluna);
            tabelaProfissionais.appendChild(linha);

            exibirMensagem("Erro ao consultar profissionais.", "error");
        }
    }

    // Envia um novo profissional para a API.
    if (formularioProfissional) {

        formularioProfissional.addEventListener("submit", async function (evento) {

            evento.preventDefault();

            const nomeProfissional = campoNome.value.trim();
            const especialidade = campoEspecialidade.value.trim();

            // Verifica se os campos foram preenchidos.
            if (!nomeProfissional || !especialidade) {
                exibirMensagem("Preencha todos os campos.", "error");
                return;
            }

            // Objeto seguindo exatamente o CreateProfissionalDTO.
            const novoProfissional = {
                nomeProfissional: nomeProfissional,
                especialidade: especialidade
            };

            try {

                await requisicaoAPI("/profissional", {
                    method: "POST",
                    body: JSON.stringify(novoProfissional)
                });

                exibirMensagem("Profissional cadastrado com sucesso!", "success");

                // Limpa os campos após o cadastro.
                formularioProfissional.reset();

                // Atualiza a tabela com os dados da API.
                await listarProfissionais();

            } catch (erro) {

                console.error("Erro ao cadastrar profissional:", erro);

                exibirMensagem(
                    erro.message || "Não foi possível cadastrar o profissional.",
                    "error"
                );
            }
        });
    }

    // Carrega a listagem ao abrir a página.
    listarProfissionais();

});
