const $ = (s) => document.querySelector(s);
const raiz = document.documentElement;
const intro = $('#intro'), botao = $('#entrar'), mundo = $('#mundo'), palco = $('.palco');
const dica = $('.dica'), ocioso = $('.ocioso'), botaoLuz = $('#luz'), rotulo = $('#luz .rotulo');
const lanterna = $('.lanterna'), cartao = $('#cartao');

// ---------- TEXTOS DAS SEÇÕES (troque pelos seus!) ----------
const secoes = {
  sobre: { titulo: 'Sobre mim', html: '<p>Sou o Eduardo, estudante de Sistemas de Informação na UFES.</p><p>Gosto de criar, inovar e aprender coisas novas.</p>' },
  faculdade: { titulo: 'Faculdade', html: '<p>Curso Sistemas de Informação na UFES, Campus Alegre.</p><p></p>' },
  contato: { titulo: 'Contato', html: '<p>Vamos conversar?</p><a href="https://instagram.com/educamphos" target="_blank" rel="noopener">Instagram</a><a href="https://linkedin.com/in/eduardocamposbr" target="_blank" rel="noopener">LinkedIn</a><a href="mailto:eduardocamosbat@gmail.com">E-mail</a>' },
  robotica: { titulo: ' ', html: '<p></p>' },
  seguranca: { titulo: ' ', html: '<p></p>' },
  relogio: { titulo: '03:00', html: '<p>Sim, eu estou acordado a essa hora, O site precisava de clima!</p>' }
};

// ---------- PONTOS INTERATIVOS: áreas clicáveis no quarto 192x108 ----------
const W = 192, H = 108;
const pontos = [
  ['sobre', 106, 10, 44, 30, 'Sobre mim'],
  ['faculdade', 66, 36, 44, 16, 'Faculdade'],
  ['contato', 94, 52, 12, 6, 'Contato'],
  ['robotica', 34, 12, 14, 18, 'Robótica'],
  ['seguranca', 34, 34, 14, 18, 'Segurança'],
  ['relogio', 110, 41, 22, 8, '03:00'],
  ['ventilador', 152, 60, 20, 30, 'Ventilador']
];
let ventilando = false;

// ---------- DESENHO EM PIXEL ART ----------
const g = $('#quarto').getContext('2d');
const r = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const p = (x, y, c) => r(x, y, 1, 1, c);
const cor = { r: '#ff3b4a', g: '#9aa0c6', c: '#4fd0e0', k: '#14141c', y: '#f7c531', o: '#f08a24', b: '#70452f', w: '#e8e8f5' };
// desenha um sprite: cada letra é uma cor (veja o objeto "cor"), "." é vazio
function spr(x, y, linhas) {
  linhas.forEach((l, j) => [...l].forEach((ch, i) => { if (cor[ch]) p(x + i, y + j, cor[ch]); }));
}
const PESSOA = ['...kk...', '..kkkk..', '..bbbb..', '.bwbwbb.', '.bbbbbb.', '..bkkb..', '..cccc..', '.cccccc.', '.c.ccc.c', '..c..c..'];
const CADEADO = ['..yyyy..', '.y....y.', '.y....y.', 'oooooooo', 'oooooooo', 'oookkooo', 'oookkooo', 'oooooooo', 'oooooooo', 'oooooooo'];
const DIGITOS = { 0: ['111', '101', '101', '101', '111'], 3: ['111', '001', '111', '001', '111'] };
function digito(n, x, y, c) { DIGITOS[n].forEach((l, j) => [...l].forEach((v, i) => { if (v === '1') p(x + i, y + j, c); })); }

function desenha(t) {
  // parede e piso
  r(0, 0, W, 78, '#2b2d4a'); r(0, 0, W, 2, '#23253f');
  r(0, 76, W, 2, '#1c1d33'); r(0, 78, W, 30, '#5a4f66');
  for (let y = 90; y < H; y += 12) r(0, y, W, 1, '#4d4358');
  for (let x = 0; x < W; x += 32) r(x, 78, 1, 30, '#4d4358');

  // porta com boné e casaco
  r(4, 22, 24, 56, '#a8501f'); r(6, 26, 20, 22, '#7d3a14'); r(6, 52, 20, 22, '#7d3a14');
  r(24, 50, 2, 3, '#d6d6e8'); r(8, 28, 12, 1, '#d6d6e8');
  r(9, 29, 6, 3, '#14141c'); r(9, 32, 8, 1, '#14141c'); r(15, 29, 8, 18, '#4a4a30'); r(12, 29, 3, 14, '#2a3a5a');

  // pôsteres
  [[34, 12, '#3b2a73', PESSOA], [34, 34, '#14503a', CADEADO]].forEach(([x, y, bg, s]) => {
    r(x, y, 14, 18, '#e8e8f5'); r(x + 1, y + 1, 12, 16, bg); spr(x + 3, y + 3, s);
  });

  // bandeira do Brasil
  r(54, 4, 46, 30, '#2e8b3d');
  for (let dy = -11; dy <= 11; dy++) { const hw = Math.round(19 * (1 - Math.abs(dy) / 12)); r(77 - hw, 19 + dy, hw * 2, 1, '#f5d90a'); }
  for (let dy = -7; dy <= 7; dy++) { const hw = Math.round(Math.sqrt(49 - dy * dy)); r(77 - hw, 19 + dy, hw * 2, 1, '#1d3f8f'); }
  for (let dx = -7; dx <= 7; dx++) p(77 + dx, 20 + Math.round(dx * -0.2), '#e8e8f5');
  [[72, 15], [75, 13], [80, 15], [83, 18], [71, 20], [74, 23], [79, 22], [81, 24], [76, 17], [73, 24]].forEach(([x, y]) => p(x, y, '#e8e8f5'));

  // quadro branco com rabiscos
  r(106, 10, 44, 30, '#8a8fb0'); r(107, 11, 42, 28, '#e8e8f5');
  r(111, 16, 18, 1, '#e0453a'); r(111, 20, 26, 1, '#3d6fd1'); r(111, 24, 14, 1, '#2e8b3d');
  r(139, 14, 6, 6, '#f7c531'); p(140, 16, '#14141c'); p(143, 16, '#14141c'); r(140, 18, 4, 1, '#14141c');
  r(128, 27, 9, 7, '#3d6fd1'); r(129, 28, 7, 5, '#e8e8f5'); r(137, 30, 6, 1, '#3d6fd1');
  r(110, 39, 16, 1, '#6f76a0'); p(112, 38, '#e0453a'); p(116, 38, '#3d6fd1');

  // prateleira: relógio 03:00, livros e LED
  r(106, 49, 44, 2, '#14141c');
  for (let x = 106; x < 150; x++) p(x, 51, `hsl(${(x * 8 + t / 15) % 360},90%,60%)`);
  r(110, 41, 22, 8, '#14141c');
  digito(0, 112, 43, '#ff3b4a'); digito(3, 116, 43, '#ff3b4a'); digito(0, 122, 43, '#ff3b4a'); digito(0, 126, 43, '#ff3b4a');
  if (t % 1000 < 500) { p(120, 44, '#ff3b4a'); p(120, 46, '#ff3b4a'); }
  [[136, 41, 3, 8, '#1d3f8f'], [139, 43, 3, 6, '#f08a24'], [142, 40, 3, 9, '#2e8b3d'], [145, 42, 3, 7, '#ff3b4a']].forEach(([x, y, w, h, c]) => r(x, y, w, h, c));

  // janela com cidade à noite
  r(154, 8, 32, 32, '#cfd3ea'); r(156, 10, 28, 28, '#0f1030');
  [[158, 6, 14], [165, 8, 20], [174, 5, 11], [179, 5, 17]].forEach(([x, w, h]) => {
    r(x, 38 - h, w, h, '#1c1d33');
    for (let yy = 38 - h + 2; yy < 37; yy += 3) for (let xx = x + 1; xx < x + w - 1; xx += 3) {
      if ((xx * 7 + yy * 13 + ((t / 2500) | 0)) % 5 < 2) p(xx, yy, '#f7c531');
    }
  });
  r(178, 13, 4, 4, '#f5f0c8'); p(160, 13, '#fff'); p(170, 16, '#fff'); p(182, 22, '#fff');
  r(169, 10, 2, 28, '#cfd3ea'); r(156, 23, 28, 2, '#cfd3ea');

  // mesa
  r(54, 56, 82, 3, '#cfd3ea'); r(56, 59, 78, 19, '#9aa0c6');
  r(108, 63, 24, 12, '#8a90b8'); r(110, 65, 20, 3, '#6f76a0'); r(110, 70, 20, 3, '#6f76a0'); r(118, 66, 4, 1, '#cfd3ea'); r(118, 71, 4, 1, '#cfd3ea');
  r(58, 59, 2, 19, '#8a90b8');

  // monitor
  r(66, 36, 44, 16, '#14141c'); r(68, 38, 40, 12, '#2a8fa8');
  r(70, 40, 18, 1, '#4fd0e0'); r(70, 43, 26, 1, '#4fd0e0'); r(70, 46, 12, 1, '#4fd0e0');
  r(92, 40, 14, 8, '#4fd0e0'); r(92, 40, 14, 2, '#e8e8f5');
  if (t % 800 < 400) r(84, 46, 2, 1, '#e8e8f5');
  r(85, 52, 6, 4, '#14141c');
  g.globalAlpha = 0.1; r(56, 48, 64, 30, '#4fd0e0'); g.globalAlpha = 1;

  // itens da mesa
  r(72, 54, 22, 2, '#8a8fb0');
  r(96, 54, 7, 2, '#14141c'); r(97, 54, 5, 1, t % 1200 < 600 ? '#4fd0e0' : '#3d6fd1');
  r(114, 46, 6, 10, '#f08a24'); r(115, 44, 4, 2, '#c76a12'); r(120, 45, 2, 4, '#c76a12');
  r(123, 50, 5, 6, '#f7c531'); p(124, 48, '#ff3b4a'); p(125, 47, '#3d6fd1'); p(126, 48, '#2e8b3d'); r(124, 49, 3, 1, '#a8801a');
  r(129, 52, 6, 4, '#c0613a'); r(130, 48, 1, 4, '#4f7a2a'); r(132, 46, 1, 6, '#a8b83a'); r(134, 49, 1, 3, '#4f7a2a');

  // cadeira (de costas)
  r(78, 60, 18, 15, '#14141c'); r(80, 62, 14, 2, '#2a2a38'); r(76, 75, 22, 4, '#14141c');
  r(86, 79, 3, 12, '#6f6f80'); r(76, 91, 24, 2, '#6f6f80'); r(76, 93, 3, 2, '#14141c'); r(86, 93, 3, 2, '#14141c'); r(97, 93, 3, 2, '#14141c');

  // sansevieria
  [26, 32, 22, 30, 24, 28].forEach((h, i) => r(138 + i * 2, 82 - h, 2, h, i % 2 ? '#a8b83a' : '#4f7a2a'));
  r(137, 82, 14, 6, '#c0613a'); r(136, 81, 16, 2, '#d57a4a');

  // ventilador (clique para ligar)
  const ang = ventilando ? t / 90 : 0;
  r(161, 79, 3, 8, '#dfe8ff'); r(154, 86, 16, 2, '#3d6fd1');
  for (let dy = -9; dy <= 9; dy++) { const hw = Math.round(Math.sqrt(81 - dy * dy)); r(162 - hw, 70 + dy, hw * 2, 1, '#dfe8ff'); }
  for (let dy = -7; dy <= 7; dy++) { const hw = Math.round(Math.sqrt(49 - dy * dy)); r(162 - hw, 70 + dy, hw * 2, 1, '#9fb4ee'); }
  for (let k = 0; k < 3; k++) { const a = ang + k * 2.094; for (let d = 0; d <= 7; d++) p(Math.round(162 + Math.cos(a) * d), Math.round(70 + Math.sin(a) * d), '#3d6fd1'); }
  r(161, 69, 3, 3, '#1d3f8f');

  // bolsa de crochê
  r(177, 50, 2, 2, '#cfd3ea'); r(177, 52, 1, 4, '#d9c46c'); r(172, 56, 12, 20, '#f2e08a');
  for (let yy = 0; yy < 20; yy++) for (let xx = 0; xx < 12; xx++) if ((xx + yy) % 2 === 0) p(172 + xx, 56 + yy, '#d9c46c');
  r(174, 54, 3, 3, '#14141c');
}

function loop(t) { desenha(t); requestAnimationFrame(loop); }
requestAnimationFrame(loop);

// ---------- CRIA OS PONTOS CLICÁVEIS ----------
const resumos = {
  sobre: 'Conheça um pouco mais sobre mim.',
  faculdade: 'Minha formação em Sistemas de Informação na UFES.',
  contato: 'Formas de entrar em contato comigo.',
  robotica: 'Um tema que representa meus interesses e curiosidades.',
  seguranca: 'Meu interesse por segurança da informação.',
  relogio: 'Por que o quarto marca três da manhã?',
  ventilador: 'Clique para ligar ou desligar.'
};
pontos.forEach(([id, x, y, w, h, nome]) => {
  const b = document.createElement('button');
  b.className = 'ponto';
  b.dataset.secao = id;
  // O rótulo é apenas o título; o conteúdo completo só aparece após abrir.
  b.dataset.label = nome || id;
  b.setAttribute('aria-label', nome || id);
  b.style.cssText = `left:${x / W * 100}%;top:${y / H * 100}%;width:${w / W * 100}%;height:${h / H * 100}%`;

  // Em telas touch, o primeiro toque revela o título; o segundo abre o conteúdo.
  b.addEventListener('click', () => {
    if (id === 'ventilador') {
      ventilando = !ventilando;
      b.classList.add('selecionado');
      return;
    }
    if (dispositivoToque && !b.classList.contains('titulo-visivel')) {
      document.querySelectorAll('.ponto.titulo-visivel').forEach(p => p.classList.remove('titulo-visivel'));
      b.classList.add('titulo-visivel');
      return;
    }
    document.querySelectorAll('.ponto.titulo-visivel').forEach(p => p.classList.remove('titulo-visivel'));
    abrir(id);
  });
  palco.appendChild(b);
});

// ---------- CÂMERA ----------
function medir() {
  raiz.style.setProperty('--sobra', Math.max(0, (palco.offsetWidth - innerWidth) / 2) + 'px');
  raiz.style.setProperty('--sobraY', Math.max(0, (palco.offsetHeight - innerHeight) / 2) + 'px');
}
addEventListener('resize', medir);
medir();

// ---------- LUZ, LANTERNA E TEMPO PARADO ----------
let entrou = false, timer;
const dispositivoToque = window.matchMedia('(hover: none), (pointer: coarse)').matches;
if (dispositivoToque) {
  dica.textContent = 'Arraste para explorar o quarto. Toque nos objetos para descobrir mais.';
}
function mover(x, y) {
  raiz.style.setProperty('--x', x + 'px');
  raiz.style.setProperty('--y', y + 'px');
  raiz.style.setProperty('--px', (x / innerWidth * 2 - 1).toFixed(3));
  raiz.style.setProperty('--py', (y / innerHeight * 2 - 1).toFixed(3));
  lanterna.style.transform = `translate(${x - 3}px, ${y - 16}px) rotate(45deg)`;
}
function reiniciarTimer() {
  ocioso.classList.remove('visivel');
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (entrou && !document.body.classList.contains('luz-acesa')) ocioso.classList.add('visivel');
  }, 10000);
}
botao.addEventListener('click', (e) => {
  entrou = true;
  document.body.classList.add('dentro');
  intro.classList.add('saindo');
  mundo.classList.remove('escondido');
  mover(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2);
  reiniciarTimer();
});
document.addEventListener('pointermove', (e) => { mover(e.clientX, e.clientY); dica.classList.add('sumir'); reiniciarTimer(); });
document.addEventListener('pointerdown', (e) => mover(e.clientX, e.clientY));

botaoLuz.addEventListener('click', () => {
  document.body.classList.toggle('luz-acesa');
  rotulo.textContent = document.body.classList.contains('luz-acesa') ? 'apagar a luz' : 'acender a luz';
  reiniciarTimer();
});

// ---------- CARTÕES ----------
function abrir(nome) {
  const s = secoes[nome];
  if (!s) return;
  const caixa = $('#cartao .caixa');
  caixa.className = `caixa tema-${nome}`;
  $('#cartao h2').textContent = s.titulo;
  $('#cartao .corpo').innerHTML = s.html;
  cartao.hidden = false;
}
const fechar = () => { cartao.hidden = true; };
$('.fechar').addEventListener('click', fechar);
cartao.addEventListener('click', (e) => { if (e.target === cartao) fechar(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fechar(); });
