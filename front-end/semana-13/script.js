let idiomaAtual = 'pt-BR';

const textos = {
    'pt-BR': {
        titulo: 'TaskFlow',
        descricao: 'Sistema para organizar tarefas.',
        labelTarefa: 'Digite uma tarefa:',
        botaoAdicionar: 'Adicionar tarefa',
        feedback: 'Tarefa adicionada com sucesso!',
        data: 'Data atual',
        preco: 'Preço do plano'
    },

    'en-US': {
        titulo: 'TaskFlow',
        descricao: 'System to organize tasks.',
        labelTarefa: 'Type a task:',
        botaoAdicionar: 'Add task',
        feedback: 'Task added successfully!',
        data: 'Current date',
        preco: 'Plan price'
    }
};

function atualizarFormatos() {

    const data = new Date();

    const preco = 29.9;

    document.getElementById('dataAtual').textContent =
        textos[idiomaAtual].data +
        ': ' +
        new Intl.DateTimeFormat(idiomaAtual).format(data);

    document.getElementById('precoExemplo').textContent =
        textos[idiomaAtual].preco +
        ': ' +
        new Intl.NumberFormat(
            idiomaAtual,
            {
                style: 'currency',
                currency:
                    idiomaAtual === 'pt-BR'
                        ? 'BRL'
                        : 'USD'
            }
        ).format(preco);
}

function trocarIdioma(idioma) {

    idiomaAtual = idioma;

    document.documentElement.lang = idioma;

    document.getElementById('titulo').textContent =
        textos[idioma].titulo;

    document.getElementById('descricao').textContent =
        textos[idioma].descricao;

    document.getElementById('labelTarefa').textContent =
        textos[idioma].labelTarefa;

    document.getElementById('botaoAdicionar').textContent =
        textos[idioma].botaoAdicionar;

    atualizarFormatos();
}

function adicionarTarefa() {

    const campo =
        document.getElementById('tarefa');

    const lista =
        document.getElementById('lista');

    const feedback =
        document.getElementById('feedback');

    if (campo.value.trim() === '') {
        return;
    }

    const item =
        document.createElement('li');

    item.textContent = campo.value;

    lista.appendChild(item);

    feedback.textContent =
        textos[idiomaAtual].feedback;

    campo.value = '';

    campo.focus();
}

document
    .getElementById('botaoAdicionar')
    .addEventListener(
        'click',
        adicionarTarefa
    );

document
    .getElementById('btnPT')
    .addEventListener(
        'click',
        () => trocarIdioma('pt-BR')
    );

document
    .getElementById('btnEN')
    .addEventListener(
        'click',
        () => trocarIdioma('en-US')
    );

document
    .getElementById('tarefa')
    .addEventListener(
        'keydown',
        function (event) {

            if (event.key === 'Enter') {
                adicionarTarefa();
            }

        }
    );

atualizarFormatos();