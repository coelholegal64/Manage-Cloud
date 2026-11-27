var botaoTema = document.querySelector('.tema-toggle');
var logoTopo = document.querySelector('.header .logo img');

function atualizarTema() {
  var escuro = document.documentElement.classList.contains('escuro');

  if (escuro) {
    botaoTema.setAttribute('aria-label', 'Ativar tema claro');
    botaoTema.title = 'Tema claro';
    logoTopo.src = 'imagens/logo-manage-cloud-negativo.png';
  } else {
    botaoTema.setAttribute('aria-label', 'Ativar tema escuro');
    botaoTema.title = 'Tema escuro';
    logoTopo.src = 'imagens/logo-manage-cloud.png';
  }
  botaoTema.setAttribute('aria-pressed', String(escuro));
}

function trocarTema() {
  document.documentElement.classList.toggle('escuro');

  if (document.documentElement.classList.contains('escuro')) {
    localStorage.setItem('tema', 'escuro');
  } else {
    localStorage.setItem('tema', 'claro');
  }
  atualizarTema();
}

if (botaoTema) {
  botaoTema.addEventListener('click', trocarTema);
  atualizarTema();
}
