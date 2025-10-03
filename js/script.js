document.addEventListener('DOMContentLoaded', () => {
    const tabelaBody = document.querySelector('#tabela-alunos tbody');
    const btnAdicionar = document.getElementById('btn-adicionar');
    const form = document.getElementById('form-aluno');

    // Função para buscar os alunos do localStorage
    const getAlunos = () => {
        return JSON.parse(localStorage.getItem('alunos')) || [];
    };

    // Função para salvar os alunos no localStorage
    const salvarAlunos = (alunos) => {
        localStorage.setItem('alunos', JSON.stringify(alunos));
    };

    // Função para carregar e exibir os alunos na tabela
    const carregarTabela = () => {
        if (!tabelaBody) return; // Não faz nada se a tabela não existir na página

        tabelaBody.innerHTML = ''; // Limpa a tabela antes de carregar
        const alunos = getAlunos();

        alunos.forEach(aluno => {
            const novaLinha = document.createElement('tr');
            const dataFormatada = new Date(aluno.dataNascimento).toLocaleDateString('pt-BR', { timeZone: 'UTC' });

            novaLinha.innerHTML = `
                <td>${aluno.ra}</td>
                <td>${aluno.nome}</td>
                <td>${dataFormatada}</td>
                <td><button class="btn-remover" data-ra="${aluno.ra}">Remover</button></td>
            `;
            tabelaBody.appendChild(novaLinha);
        });
    };

    // Função para adicionar um novo aluno
    const adicionarAluno = (event) => {
        event.preventDefault(); // Impede o recarregamento da página pelo formulário

        const ra = document.getElementById('ra').value;
        const nome = document.getElementById('nome').value;
        const dataNascimento = document.getElementById('data-nascimento').value;

        if (!ra || !nome || !dataNascimento) {
            alert('Por favor, preencha todos os campos.');
            return;
        }

        const alunos = getAlunos();
        
        // Verifica se o RA já existe
        if (alunos.some(aluno => aluno.ra === ra)) {
            alert('Este RA já está cadastrado.');
            return;
        }

        alunos.push({ ra, nome, dataNascimento });
        salvarAlunos(alunos);

        form.reset();
        alert('Aluno adicionado com sucesso!');
        carregarTabela(); // Recarrega a tabela para mostrar o novo aluno
    };

    // Função para remover um aluno
    const removerAluno = (event) => {
        if (event.target.classList.contains('btn-remover')) {
            const raParaRemover = event.target.dataset.ra;
            let alunos = getAlunos();
            alunos = alunos.filter(aluno => aluno.ra !== raParaRemover);
            salvarAlunos(alunos);
            carregarTabela(); // Recarrega a tabela para refletir a remoção
        }
    };

    // Adiciona os "escutadores" de eventos apenas se os elementos existirem na página
    if (form) {
        form.addEventListener('submit', adicionarAluno); // Usar 'submit' é mais apropriado para formulários
    }
    if (tabelaBody) {
        tabelaBody.addEventListener('click', removerAluno);
    }

    // Carrega a tabela assim que a página é aberta
    carregarTabela();
});