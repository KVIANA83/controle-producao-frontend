
/*
 * dashboard.js
 *
 * Responsabilidade:
 * Consultar os dados disponíveis na API e atualizar
 * os indicadores do dashboard.
 *
 * Endpoints utilizados:
 * GET /paciente
 * GET /profissional
 */

// Aguarda o carregamento completo do HTML.
document.addEventListener("DOMContentLoaded", function () {

    // Elementos HTML dos indicadores.
    const totalAtendimentos = document.getElementById("total-attendances");
    const totalPacientes = document.getElementById("total-patients");
    const totalProfissionais = document.getElementById("total-professionals");

    // Elementos responsáveis pela exibição do conteúdo.
    const estadoVazio = document.getElementById("dashboard-empty-state");
    const dadosDashboard = document.getElementById("dashboard-data");
    const resumoProducao = document.getElementById("production-summary");

    // Atualiza a mensagem apresentada no dashboard.
    function exibirMensagem(mensagem) {
        if (estadoVazio) {
            estadoVazio.textContent = mensagem;
            estadoVazio.hidden = false;
        }

        if (dadosDashboard) {
            dadosDashboard.hidden = true;
        }
    }

    // Consulta os dados disponíveis na API.
    async function carregarDashboard() {

        try {
            // Consulta pacientes e profissionais.
            const [pacientes, profissionais] = await Promise.all([
                requisicaoAPI("/paciente"),
                requisicaoAPI("/profissional")
            ]);

            // Verifica se a API retornou listas válidas.
            if (!Array.isArray(pacientes) || !Array.isArray(profissionais)) {
                throw new Error("A API retornou dados em formato inesperado.");
            }

            // Atualiza o total de pacientes.
            if (totalPacientes) {
                totalPacientes.textContent = pacientes.length;
            }

            // Atualiza o total de profissionais.
            if (totalProfissionais) {
                totalProfissionais.textContent = profissionais.length;
            }

            // Não existe consulta GET de atendimentos no backend atual.
            if (totalAtendimentos) {
                totalAtendimentos.textContent = "—";
            }

            // Informa a situação da produção.
            if (resumoProducao) {
                resumoProducao.textContent =
                    "A consulta de atendimentos ainda não está disponível na API.";
            }

            // Se não houver pacientes nem profissionais cadastrados.
            if (pacientes.length === 0 && profissionais.length === 0) {
                exibirMensagem("Ainda não existem pacientes ou profissionais cadastrados.");
                return;
            }

            // Exibe os indicadores carregados.
            if (estadoVazio) {
                estadoVazio.hidden = true;
            }

            if (dadosDashboard) {
                dadosDashboard.hidden = false;
            }

        } catch (erro) {

            // Registra o erro no console para análise posterior.
            console.error("Erro ao carregar dashboard:", erro);

            // Informa ao usuário que não foi possível carregar os dados.
            exibirMensagem(
                "Não foi possível carregar os dados do dashboard. Tente novamente mais tarde."
            );
        }
    }

    // Inicia o carregamento dos indicadores.
    carregarDashboard();

});
