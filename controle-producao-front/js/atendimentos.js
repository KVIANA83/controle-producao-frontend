
/*
 * atendimentos.js
 *
 * Responsabilidade:
 * Consultar pacientes e profissionais e registrar
 * novos atendimentos utilizando a API.
 *
 * Endpoints:
 * GET  /paciente
 * GET  /profissional
 * POST /atendimento
 */

document.addEventListener("DOMContentLoaded", function () {

    // Elementos do formulário.
    const formularioAtendimento = document.getElementById("attendance-form");
    const campoPaciente = document.getElementById("attendance-patient");
    const campoProfissional = document.getElementById("attendance-professional");
    const campoData = document.getElementById("attendance-date");
    const mensagem = document.getElementById("attendance-message");

    // Elemento da tabela.
    const tabelaAtendimentos = document.getElementById("attendances-table-body");

    // Apresenta mensagens de sucesso ou erro.
    function exibirMensagem(texto, tipo) {
        if (!mensagem) return;

        mensagem.textContent = texto;
        mensagem.className = `form-message ${tipo}`;
    }

    // Consulta os pacientes e preenche o campo de seleção.
    async function carregarPacientes() {

        try {
            const pacientes = await requisicaoAPI("/paciente");

            if (!Array.isArray(pacientes)) {
                throw new Error("Lista de pacientes inválida.");
            }

            campoPaciente.innerHTML = "";

            const opcaoInicial = document.createElement("option");
            opcaoInicial.value = "";
            opcaoInicial.textContent = "Selecione o paciente";
            campoPaciente.appendChild(opcaoInicial);

            pacientes.forEach(function (paciente) {

                const opcao = document.createElement("option");

                opcao.value = paciente.idPaciente;
                opcao.textContent = paciente.nomePaciente;

                campoPaciente.appendChild(opcao);
            });

        } catch (erro) {
            console.error("Erro ao carregar pacientes:", erro);
            campoPaciente.innerHTML = '<option value="">Erro ao carregar pacientes</option>';
            throw erro;
        }
    }

    // Consulta os profissionais e preenche o campo de seleção.
    async function carregarProfissionais() {

        try {
            const profissionais = await requisicaoAPI("/profissional");

            if (!Array.isArray(profissionais)) {
                throw new Error("Lista de profissionais inválida.");
            }

            campoProfissional.innerHTML = "";

            const opcaoInicial = document.createElement("option");
            opcaoInicial.value = "";
            opcaoInicial.textContent = "Selecione o profissional";
            campoProfissional.appendChild(opcaoInicial);

            profissionais.forEach(function (profissional) {

                const opcao = document.createElement("option");

                opcao.value = profissional.idProfissional;
                opcao.textContent = profissional.nomeProfissional;

                campoProfissional.appendChild(opcao);
            });

        } catch (erro) {
            console.error("Erro ao carregar profissionais:", erro);
            campoProfissional.innerHTML = '<option value="">Erro ao carregar profissionais</option>';
            throw erro;
        }
    }

    // Apresenta os dados do atendimento cadastrado.
    function exibirAtendimento(atendimento) {

        if (!tabelaAtendimentos) return;

        const linha = document.createElement("tr");

        const colunaData = document.createElement("td");
        colunaData.textContent = atendimento.dataAtendimento;

        const colunaPaciente = document.createElement("td");
        colunaPaciente.textContent = atendimento.nomePaciente;

        const colunaProfissional = document.createElement("td");
        colunaProfissional.textContent = atendimento.nomeProfissional;

        const colunaEspecialidade = document.createElement("td");
        colunaEspecialidade.textContent = atendimento.especialidade || "—";

        linha.appendChild(colunaData);
        linha.appendChild(colunaPaciente);
        linha.appendChild(colunaProfissional);
        linha.appendChild(colunaEspecialidade);

        // Remove a mensagem inicial da tabela, se existir.
        if (tabelaAtendimentos.querySelector("td[colspan]")) {
            tabelaAtendimentos.innerHTML = "";
        }

        tabelaAtendimentos.appendChild(linha);
    }

    // Envia um novo atendimento para a API.
    if (formularioAtendimento) {

        formularioAtendimento.addEventListener("submit", async function (evento) {

            evento.preventDefault();

            const novoAtendimento = {
                idPaciente: Number(campoPaciente.value),
                idProfissional: Number(campoProfissional.value),
                dataAtendimento: campoData.value
            };

            if (!novoAtendimento.idPaciente ||
                !novoAtendimento.idProfissional ||
                !novoAtendimento.dataAtendimento) {

                exibirMensagem("Preencha todos os campos.", "error");
                return;
            }

            try {

                const atendimento = await requisicaoAPI("/atendimento", {
                    method: "POST",
                    body: JSON.stringify(novoAtendimento)
                });

                exibirMensagem("Atendimento registrado com sucesso!", "success");

                // Apresenta o atendimento retornado pela API.
                exibirAtendimento(atendimento);

                // Limpa os campos do formulário.
                formularioAtendimento.reset();

            } catch (erro) {

                console.error("Erro ao registrar atendimento:", erro);

                exibirMensagem(
                    erro.message || "Não foi possível registrar o atendimento.",
                    "error"
                );
            }
        });
    }

    // Carrega as opções dos campos ao abrir a página.
    async function inicializarFormulario() {

        try {
            await Promise.all([
                carregarPacientes(),
                carregarProfissionais()
            ]);

        } catch (erro) {
            exibirMensagem(
                "Não foi possível carregar os dados para o formulário.",
                "error"
            );
        }
    }

    // Inicia o carregamento.
    inicializarFormulario();

});
