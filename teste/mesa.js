// Versão de teste: a mesa de tiragens, sem conta, sem salvar nada.
const TIRAGENS = {
  3: { titulo: 'Tríade da Jornada (3 Cartas)', posicoes: ['1. A Situação', '2. Pede Atenção', '3. Orientação'] },
  1: { titulo: 'Reflexão Rápida (1 Arcano)', posicoes: ['Arcano Regente'] },
};
const $ = (id) => document.getElementById(id);
const VERSO = '<div class="deck-card-pattern"><svg viewBox="0 0 40 60" width="28" height="42" fill="none" stroke="currentColor"><circle cx="20" cy="30" r="14" stroke-width="1.2" stroke-dasharray="2 2"/><polygon points="20,10 27,25 40,30 27,35 20,50 13,35 0,30 13,25" stroke-width="1"/><circle cx="20" cy="30" r="4" fill="currentColor"/></svg></div>';
let estado = null;

function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function preparar() {
  const campo = $('question');
  if (!campo.reportValidity()) return false;
  estado = { ...TIRAGENS[$('spreadType').value], pergunta: campo.value.trim(), baralho: embaralhar(ARCANOS), escolhidas: [] };
  $('resultsContainer').style.display = 'none';
  return true;
}

function abrirMesa() {
  if (preparar()) $('breathModal').classList.add('active');
}

function irParaMesa() {
  $('breathModal').classList.remove('active');
  $('interactiveDeckSection').style.display = 'block';
  desenharMesa();
  $('interactiveDeckSection').scrollIntoView({ behavior: 'smooth' });
}

function fecharMesa() {
  $('interactiveDeckSection').style.display = 'none';
}

function desenharMesa() {
  const feitas = estado.escolhidas.length;
  const proxima = estado.posicoes[feitas];
  $('deckSelectionPrompt').innerHTML = proxima
    ? `Escolha a carta com sua intuição para: <strong>${proxima}</strong> (${feitas}/${estado.posicoes.length})`
    : 'Todas as cartas foram escolhidas! Revelando o Oráculo...';
  $('pickedSlotsTray').innerHTML = estado.posicoes.map((pos, i) => {
    const e = estado.escolhidas[i];
    return `<div class="picked-slot-chip ${e ? 'filled' : ''} ${i === feitas ? 'current-target' : ''}"><div class="slot-pos-label">${pos}</div><div class="slot-card-status">${e ? `✦ ${e.carta.nome}` : i === feitas ? 'Escolha agora' : 'Aguardando'}</div></div>`;
  }).join('');
  $('interactiveDeckBoard').replaceChildren(...estado.baralho.map((carta, i) => {
    const usada = estado.escolhidas.some((e) => e.carta === carta);
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = `deck-card-item ${usada ? 'picked' : ''}`;
    botao.setAttribute('aria-label', usada ? 'Carta já escolhida' : `Escolher a carta ${i + 1}`);
    botao.innerHTML = VERSO;
    botao.onclick = () => escolher(carta);
    return botao;
  }));
}

function sortear(carta) {
  estado.escolhidas.push({ carta, invertida: Math.random() < 0.22 });
}

function escolher(carta) {
  if (estado.escolhidas.length >= estado.posicoes.length || estado.escolhidas.some((e) => e.carta === carta)) return;
  sortear(carta);
  desenharMesa();
  if (estado.escolhidas.length === estado.posicoes.length) setTimeout(revelar, 700);
}

function escolherRestantes() {
  if (estado.escolhidas.length >= estado.posicoes.length) return;
  for (const carta of estado.baralho) {
    if (estado.escolhidas.length >= estado.posicoes.length) break;
    if (!estado.escolhidas.some((e) => e.carta === carta)) sortear(carta);
  }
  desenharMesa();
  setTimeout(revelar, 500);
}

function embaralharMesa() {
  estado.baralho = embaralhar(estado.baralho);
  desenharMesa();
}

function tiragemRapida() {
  if (!preparar()) return;
  estado.baralho.slice(0, estado.posicoes.length).forEach(sortear);
  revelar();
}

function revelar() {
  fecharMesa();
  $('spreadInfo').innerHTML = `<h3>✦ ${estado.titulo}</h3><p></p>`;
  $('spreadInfo').querySelector('p').textContent = `"${estado.pergunta}"`;
  $('results').innerHTML = estado.escolhidas.map(({ carta, invertida }, i) => `
    <div class="card-wrapper">
      <div class="card-position-title"><span>✦</span> ${estado.posicoes[i]}</div>
      <div class="tarot-card">
        <div class="card-face front"><div class="card-back-pattern">${VERSO}</div></div>
        <div class="card-face back ${invertida ? 'inverted' : ''}">
          <div class="card-inner-frame">
            <div class="card-top-number">${carta.n}</div>
            <div class="card-svg-container card-art ${invertida ? 'inverted' : ''}"><img class="carta-img" src="cartas/${carta.img}.webp" alt="Arcano ${carta.nome}" width="420" height="804"></div>
            <div class="card-name-title">${carta.nome}</div>
            <div class="card-status-badge ${invertida ? 'inverted' : 'upright'}">${invertida ? 'Invertida' : 'Direita'}</div>
            <div class="leia-primeiro-box">
              <p class="leia-primeiro-titulo">✍️ O que essa carta desperta em você?</p>
              <textarea class="leia-primeiro-textarea" aria-label="Sua primeira impressão sobre ${carta.nome}" placeholder="Anote sua primeira impressão, antes de ler o significado tradicional..."></textarea>
              <button type="button" class="card-action-btn">✦ Revelar significado</button>
            </div>
            <div class="card-meaning-wrap" style="display:none"><div class="card-meaning-text">${invertida ? carta.i : carta.d}</div></div>
          </div>
        </div>
      </div>
    </div>`).join('');
  $('results').querySelectorAll('.card-wrapper').forEach((bloco, i) => {
    bloco.querySelector('.card-action-btn').onclick = () => {
      bloco.querySelector('.leia-primeiro-box').style.display = 'none';
      bloco.querySelector('.card-meaning-wrap').style.display = '';
    };
    setTimeout(() => bloco.querySelector('.tarot-card').classList.add('flipped'), 200 + i * 250);
  });
  $('resultsContainer').style.display = 'flex';
  $('resultsContainer').scrollIntoView({ behavior: 'smooth' });
}

function novaConsulta() {
  $('resultsContainer').style.display = 'none';
  $('question').value = '';
  $('question').focus();
}
