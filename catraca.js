const API_BASE_URL = 'https://backendacademia.vercel.app';
let cpfAtual = '';
const visor = document.getElementById('visor');
const mensagemBox = document.getElementById('mensagem');

function digitar(numero) {
    if (cpfAtual.length < 11) {
        cpfAtual += numero;
        atualizarVisor();
    }
}

function limpar() {
    cpfAtual = '';
    atualizarVisor();
    resetarMensagem();
}

function atualizarVisor() {
    // Formata visualmente para o aluno ver o CPF enquanto digita
    let formatado = cpfAtual;
    if (formatado.length > 0) {
        visor.textContent = formatado;
    } else {
        visor.textContent = '';
    }
}

function resetarMensagem() {
    mensagemBox.textContent = '';
    mensagemBox.className = 'mt-4 text-center text-xs font-black uppercase italic h-5 transition-all';
}

function exibirMensagem(texto, tipo) {
    mensagemBox.textContent = texto;
    if (tipo === 'sucesso') {
        mensagemBox.classList.add('text-green-400');
    } else if (tipo === 'erro') {
        mensagemBox.classList.add('text-red-500');
    } else if (tipo === 'aviso') {
        mensagemBox.classList.add('text-yellow-400');
    }
}

async function verificarAcesso() {
    if (cpfAtual.length < 11) {
        exibirMensagem('CPF Incompleto', 'aviso');
        return;
    }

    visor.innerHTML = '<i class="fas fa-spinner fa-spin text-2xl text-yellow-400"></i>';
    resetarMensagem();

    try {
        const resposta = await fetch(`${API_BASE_URL}/clientes/${cpfAtual}`, {
            method: 'GET'
        });

        if (resposta.ok) {
            const cliente = await resposta.json();

            if (cliente.status === true) {
                exibirMensagem(`Olá, ${cliente.nome.split(' ')[0]}!`, 'sucesso');
                visor.innerHTML = '<span class="text-green-400 font-black italic tracking-tighter"><i class="fas fa-check-circle mr-2"></i>LIBERADO</span>';
            } else {
                exibirMensagem(`Acesso Restrito - Procure a recepção`, 'erro');
                visor.innerHTML = '<span class="text-red-500 font-black italic tracking-tighter"><i class="fas fa-times-circle mr-2"></i>BLOQUEADO</span>';
            }
        } else if (resposta.status === 404) {
            exibirMensagem('Aluno não encontrado', 'aviso');
            visor.innerHTML = `<span class="text-zinc-500">${cpfAtual}</span>`;
        } else {
            exibirMensagem('Erro de Sistema', 'erro');
            visor.innerHTML = '<span class="text-red-500">ERRO</span>';
        }
    } catch (erro) {
        exibirMensagem('Offline', 'erro');
        visor.innerHTML = '<span class="text-red-500">OFFLINE</span>';
    }

    // Auto-reset
    setTimeout(() => {
        limpar();
    }, 4000);
}