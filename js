// 1. Elementos do DOM
const senhaInput = document.getElementById('senha-input');
const btnRevelar = document.getElementById('btn-revelar');
const barraForca = document.getElementById('forca-barra');
const statusTexto = document.getElementById('status-texto');
const entropiaValor = document.getElementById('entropia-valor');
const calcL = document.getElementById('calc-l');
const calcR = document.getElementById('calc-r');

// 2. Alternar visibilidade da senha (Acessibilidade e Usabilidade)
btnRevelar.addEventListener('click', () => {
    if (senhaInput.type === 'password') {
        senhaInput.type = 'text';
        btnRevelar.textContent = '🔒';
        btnRevelar.setAttribute('aria-label', 'Esconder senha');
    } else {
        senhaInput.type = 'password';
        btnRevelar.textContent = '👁️';
        btnRevelar.setAttribute('aria-label', 'Mostrar senha');
    }
});

// 3. Função Matemática para calcular o tamanho do pool (R)
function calcularPoolCaracteres(senha) {
    let r = 0;
    if (/[a-z]/.test(senha)) r += 26; // Letras minúsculas
    if (/[A-Z]/.test(senha)) r += 26; // Letras maiúsculas
    if (/[0-9]/.test(senha)) r += 10; // Números
    if (/[^a-zA-Z0-9]/.test(senha)) r += 32; // Símbolos especiais comuns
    return r;
}

// 4. Função que calcula a Entropia baseada na fórmula: E = L * log2(R)
function calcularEntropia(comprimento, pool) {
    if (comprimento === 0 || pool === 0) return 0;
    // Mudança de base do logaritmo: log2(R) = ln(R) / ln(2)
    return comprimento * (Math.log(pool) / Math.log(2));
}

// 5. Escutador do teclado para cálculo em tempo real
senhaInput.addEventListener('input', () => {
    const senha = senhaInput.value;
    const L = senha.length;
    const R = calcularPoolCaracteres(senha);
    const entropia = calcularEntropia(L, R);

    // Atualiza os dados matemáticos na tela
    calcL.textContent = L;
    calcR.textContent = R;
    entropiaValor.textContent = `${entropia.toFixed(1)} bits`;

    // 6. Atualiza a interface gráfica de acordo com os bits de entropia
    if (L === 0) {
        statusTexto.textContent = 'Vazia';
        statusTexto.style.color = 'inherit';
        barraForca.style.width = '0%';
    } else if (entropia < 28) {
        statusTexto.textContent = 'Muito Fraca (Fácil de quebrar)';
        statusTexto.style.color = 'var(--danger)';
        barraForca.style.width = '25%';
        barraForca.style.backgroundColor = 'var(--danger)';
    } else if (entropia >= 28 && entropia < 60) {
        statusTexto.textContent = 'Fraca (Suscetível a ataques)';
        statusTexto.style.color = 'var(--warning)';
        barraForca.style.width = '50%';
        barraForca.style.backgroundColor = 'var(--warning)';
    } else if (entropia >= 60 && entropia < 80) {
        statusTexto.textContent = 'Boa (Segurança padrão)';
        statusTexto.style.color = 'var(--accent-blue)';
        barraForca.style.width = '75%';
        barraForca.style.backgroundColor = 'var(--accent-blue)';
    } else {
        statusTexto.textContent = 'Altamente Segura (Excelente!)';
        statusTexto.style.color = 'var(--success)';
        barraForca.style.width = '100%';
        barraForca.style.backgroundColor = 'var(--success)';
    }
    
    // Log de depuração ética no console (sem expor a senha real por segurança)
    console.log(`Log de análise: L=${L}, R=${R}, Bits=${entropia.toFixed(2)}`);
});