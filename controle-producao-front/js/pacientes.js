
/*
 * pacientes.js
 *
 * Responsabilidade:
 * Cadastrar e listar pacientes utilizando a API.
 *
 * Endpoints:
 * GET  /paciente
 * POST /paciente
 */

document.addEventListener("DOMContentLoaded", function () {

    // Elementos do formulário.
    const formularioPaciente = document.getElementById("patient-form");
    const campoNome = document.getElementById("patient-name");
    const campoTea = document.getElementById("patient-tea");
    const mensagem = document.getElementById("patient-message");

    // Elementos da tabela.
    const tabelaPacientes = document.getElementById("patients-table-body");

    // Botão que exibe o formulário.
    const botaoMostrarFormulario = document.getElementById("show-patient-form");

    // Exibe ou oculta o formulário de cadastro.
    if (botaoMostrarFormulario && formularioPaciente) {
        botaoMostrarFormulario.addEventListener("click", function () {
            formularioPaciente.hidden = !formularioPaciente.hidden;
        });
    }

    // Apresenta mensagens de sucesso ou erro.
    function exibirMensagem(texto, tipo) {
        if (!mensagem) return;

        mensagem.textContent = texto;
        mensagem.className = `form-message ${tipo}`;
    }

    // Consulta e apresenta os pacientes cadastrados.
    async function listarPacientes() {

        try {
            const pacientes = await requisicaoAPI("/paciente");

            if (!Array.isArray(pacientes)) {
                throw new Error("A API retornou uma lista inválida de pacientes.");
            }

            // Limpa a tabela antes de inserir os registros atualizados.
            tabelaPacientes.innerHTML = "";

            if (pacientes.length === 0) {
                const linha = document.createElement("tr");
                const coluna = document.createElement("td");

                coluna.colSpan = 3;
                coluna.textContent = "Nenhum paciente cadastrado.";

                linha.appendChild(coluna);
                tabelaPacientes.appendChild(linha);
                return;
            }

            // Cria uma linha para cada paciente.
            pacientes.forEach(function (paciente) {

                const linha = document.createElement("tr");

                const colunaId = document.createElement("td");
                colunaId.textContent = paciente.idPaciente;

                const colunaNome = document.createElement("td");
                colunaNome.textContent = paciente.nomePaciente;

                const colunaTea = document.createElement("td");
                colunaTea.textContent = paciente.tea ? "Sim" : "Não";

                linha.appendChild(colunaId);
                linha.appendChild(colunaNome);
                linha.appendChild(colunaTea);

                tabelaPacientes.appendChild(linha);
            });

        } catch (erro) {
            console.error("Erro ao listar pacientes:", erro);
            exibirMensagem("Não foi possível carregar os pacientes.", "error");
        }
    }

    // Envia um novo paciente para a API.
    if (formularioPaciente) {

        formularioPaciente.addEventListener("submit", async function (evento) {

            evento.preventDefault();

            const nomePaciente = campoNome.value.trim();
            const tea = campoTea.value;

            if (!nomePaciente || tea === "") {
                exibirMensagem("Preencha todos os campos.", "error");
                return;
            }

            // Objeto seguindo exatamente o CreatePacienteDTO.
            const novoPaciente = {
                nomePaciente: nomePaciente,
                tea: tea === "true"
            };

            try {

                await requisicaoAPI("/paciente", {
                    method: "POST",
                    body: JSON.stringify(novoPaciente)
                });

                exibirMensagem("Paciente cadastrado com sucesso!", "success");

                // Limpa os campos após o cadastro.
                formularioPaciente.reset();

                // Atualiza a tabela com os dados da API.
                await listarPacientes();

            } catch (erro) {

                console.error("Erro ao cadastrar paciente:", erro);
                exibirMensagem(erro.message || "Não foi possível cadastrar o paciente.", "error");
            }
        });
    }

    // Carrega a listagem ao abrir a página.
    if (tabelaPacientes) {
        listarPacientes();
    }

});
