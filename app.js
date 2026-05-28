// app.js

// 1. Dicionários de Navegação e Telas
const screens = {
    'menu': () => document.querySelectorAll('.modal').forEach(m => m.classList.remove('active')),
    'painel': () => document.getElementById('screen-painel').classList.add('active')
};

// 2. Dicionários de Ações (Substitui IF/ELSE/SWITCH)
const actions = {
    'closeModal': () => document.getElementById('dynamic-modal').classList.remove('active'),
    'faturaInter': () => renderFatura('Inter'),
    'faturaNeon': () => renderFatura('Neon'),
    'addPriPel': () => registrarSaida({ descricao: 'Postagem PriPel', valor: 5.00, responsavel: 'LUCAS' }),
    'addNetflixMarcelo': () => registrarSaida({ descricao: 'Netflix', valor: 15.00, responsavel: 'MARCELO' })
};

// 3. Handlers de Eventos
const handleNavigation = (e) => {
    const target = e.currentTarget.getAttribute('data-target');
    (screens[target] || screens['menu'])(); // Fallback automático para o menu
};

const handleAction = (e) => {
    const action = e.currentTarget.getAttribute('data-action');
    (actions[action] || (() => console.log('Ação não mapeada')))();
};

// 4. Inicialização de Listeners
document.querySelectorAll('.nav-btn').forEach(btn => btn.addEventListener('click', handleNavigation));
document.querySelectorAll('.action-btn').forEach(btn => btn.addEventListener('click', handleAction));
document.getElementById('btn-atualizar').addEventListener('click', () => {
    // Atualiza dados via GAS de forma assíncrona
    fetchData(); 
});

// 5. Funções de Negócio
const registrarSaida = (dados) => {
    console.log("Registrando via GAS: ", dados);
    // Aqui entra o fetch() para a URL do GAS
};

const renderFatura = (cartao) => {
    const modal = document.getElementById('dynamic-modal');
    const body = document.getElementById('modal-body');
    body.innerHTML = `<h3>Fatura Cartão ${cartao}</h3><p>Carregando transações do Lucas...</p>`;
    modal.classList.add('active');
};
