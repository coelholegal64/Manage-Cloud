var botaoMenu = document.querySelector('.menu-toggle');
var menu = document.getElementById('menu-principal');

function alternarMenu() {
  menu.classList.toggle('aberto');

  if (menu.classList.contains('aberto')) {
    botaoMenu.setAttribute('aria-expanded', 'true');
    botaoMenu.setAttribute('aria-label', 'Fechar menu');
  } else {
    botaoMenu.setAttribute('aria-expanded', 'false');
    botaoMenu.setAttribute('aria-label', 'Abrir menu');
  }
}

function fecharMenu() {
  menu.classList.remove('aberto');
  botaoMenu.setAttribute('aria-expanded', 'false');
  botaoMenu.setAttribute('aria-label', 'Abrir menu');
}

if (botaoMenu && menu) {
  botaoMenu.addEventListener('click', alternarMenu);

  var linksMenu = menu.querySelectorAll('a');
  for (var i = 0; i < linksMenu.length; i++) {
    linksMenu[i].addEventListener('click', fecharMenu);
  }
}

var trilho = document.querySelector('.carrossel__trilho');
var setaAnterior = document.querySelector('[data-anterior]');
var setaProxima = document.querySelector('[data-proxima]');
var caixaIndicadores = document.querySelector('.indicadores');

function passoDaTela() {
  return trilho.children[1].offsetLeft - trilho.children[0].offsetLeft;
}

function telasPorVez() {
  return Math.max(1, Math.round(trilho.clientWidth / passoDaTela()));
}

function totalDePaginas() {
  return Math.ceil(trilho.children.length / telasPorVez());
}

function paginaAtual() {
  if (trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 4) {
    return totalDePaginas() - 1;
  }
  return Math.round(trilho.scrollLeft / (passoDaTela() * telasPorVez()));
}

function irParaPagina(pagina) {
  var primeiraTela = trilho.children[pagina * telasPorVez()];
  trilho.scrollTo({
    left: primeiraTela.offsetLeft - trilho.children[0].offsetLeft,
    behavior: 'smooth'
  });
}

function criarIndicadores() {
  caixaIndicadores.innerHTML = '';

  for (var i = 0; i < totalDePaginas(); i++) {
    var bolinha = document.createElement('button');
    bolinha.type = 'button';
    bolinha.setAttribute('aria-label', 'Ir para o grupo ' + (i + 1));
    bolinha.setAttribute('data-pagina', i);
    bolinha.addEventListener('click', function () {
      irParaPagina(Number(this.getAttribute('data-pagina')));
    });
    caixaIndicadores.appendChild(bolinha);
  }
  atualizarCarrossel();
}

function atualizarCarrossel() {
  var bolinhas = caixaIndicadores.querySelectorAll('button');

  for (var i = 0; i < bolinhas.length; i++) {
    if (i === paginaAtual()) {
      bolinhas[i].classList.add('atual');
    } else {
      bolinhas[i].classList.remove('atual');
    }
  }
  setaAnterior.disabled = trilho.scrollLeft <= 4;
  setaProxima.disabled = trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 4;
}

if (trilho) {
  setaAnterior.addEventListener('click', function () {
    irParaPagina(Math.max(0, paginaAtual() - 1));
  });
  setaProxima.addEventListener('click', function () {
    irParaPagina(Math.min(totalDePaginas() - 1, paginaAtual() + 1));
  });
  trilho.addEventListener('scroll', atualizarCarrossel);
  window.addEventListener('resize', criarIndicadores);
  criarIndicadores();
}

var lightbox = document.querySelector('.lightbox');
var imagensAmpliar = document.querySelectorAll('[data-ampliar]');

function abrirLightbox(imagem) {
  var imagemGrande = lightbox.querySelector('img');
  imagemGrande.src = imagem.src;
  imagemGrande.alt = imagem.alt;
  lightbox.classList.add('aberto');
  lightbox.querySelector('button').focus();
}

function fecharLightbox() {
  lightbox.classList.remove('aberto');
}

if (lightbox) {
  for (var i = 0; i < imagensAmpliar.length; i++) {
    imagensAmpliar[i].setAttribute('tabindex', '0');
    imagensAmpliar[i].setAttribute('role', 'button');
    imagensAmpliar[i].setAttribute('aria-label', 'Ampliar: ' + imagensAmpliar[i].alt);

    imagensAmpliar[i].addEventListener('click', function () {
      abrirLightbox(this);
    });
    imagensAmpliar[i].addEventListener('keydown', function (evento) {
      if (evento.key === 'Enter') {
        abrirLightbox(this);
      }
    });
  }

  lightbox.querySelector('button').addEventListener('click', fecharLightbox);

  lightbox.addEventListener('click', function (evento) {
    if (evento.target === lightbox) {
      fecharLightbox();
    }
  });
}

document.addEventListener('keydown', function (evento) {
  if (evento.key === 'Escape') {
    if (menu && menu.classList.contains('aberto')) {
      fecharMenu();
      botaoMenu.focus();
    }
    if (lightbox) {
      fecharLightbox();
    }
  }
});

var blocosRevelar = document.querySelectorAll('.revelar');

function revelarBlocos() {
  for (var i = 0; i < blocosRevelar.length; i++) {
    var topoDoBloco = blocosRevelar[i].getBoundingClientRect().top;
    if (topoDoBloco < window.innerHeight - 60) {
      blocosRevelar[i].classList.add('visivel');
    }
  }
}

window.addEventListener('scroll', revelarBlocos);
revelarBlocos();

var botoesVoltar = document.querySelectorAll('[data-voltar]');

for (var i = 0; i < botoesVoltar.length; i++) {
  botoesVoltar[i].addEventListener('click', function (evento) {
    var veioDoSite = document.referrer !== '' && document.referrer.indexOf(location.host) !== -1;
    if (veioDoSite && history.length > 1) {
      evento.preventDefault();
      history.back();
    }
  });
}

var formulario = document.getElementById('form-demo');

function validarCampo(campo) {
  var valor = campo.value.trim();
  var mensagem = '';

  if (campo.name === 'nome' && valor.length < 3) {
    mensagem = 'Informe seu nome completo.';
  }
  if (campo.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) {
    mensagem = 'Informe um e-mail válido.';
  }
  if (campo.name === 'telefone' && valor.replace(/\D/g, '').length < 10) {
    mensagem = 'Informe um telefone com DDD.';
  }
  if (campo.name === 'segmento' && valor === '') {
    mensagem = 'Selecione o segmento da empresa.';
  }

  var caixa = campo.closest('.campo');
  caixa.querySelector('.campo__erro').textContent = mensagem;

  if (mensagem === '') {
    caixa.classList.remove('erro');
    campo.setAttribute('aria-invalid', 'false');
    return true;
  } else {
    caixa.classList.add('erro');
    campo.setAttribute('aria-invalid', 'true');
    return false;
  }
}

function mascararTelefone() {
  var numeros = this.value.replace(/\D/g, '').slice(0, 11);
  var texto = numeros;

  if (numeros.length > 2) {
    texto = '(' + numeros.slice(0, 2) + ') ' + numeros.slice(2);
  }
  if (numeros.length > 7) {
    texto = '(' + numeros.slice(0, 2) + ') ' + numeros.slice(2, numeros.length - 4) + '-' + numeros.slice(-4);
  }
  this.value = texto;
}

function enviarFormulario(evento) {
  evento.preventDefault();

  var campos = formulario.querySelectorAll('input, select');
  var primeiroErro = null;

  for (var i = 0; i < campos.length; i++) {
    if (!validarCampo(campos[i]) && primeiroErro === null) {
      primeiroErro = campos[i];
    }
  }

  if (primeiroErro !== null) {
    primeiroErro.focus();
    return;
  }

  var sucesso = document.getElementById('form-sucesso');
  sucesso.textContent = 'Obrigado! Recebemos sua solicitação e vamos entrar em contato para agendar a demonstração.';
  sucesso.classList.add('visivel');
  sucesso.focus();
  formulario.reset();
}

if (formulario) {
  var camposForm = formulario.querySelectorAll('input, select');

  for (var i = 0; i < camposForm.length; i++) {
    camposForm[i].addEventListener('blur', function () {
      validarCampo(this);
    });
  }
  document.getElementById('telefone').addEventListener('input', mascararTelefone);
  formulario.addEventListener('submit', enviarFormulario);
}

var botaoTopo = document.querySelector('.voltar-topo');

function mostrarBotaoTopo() {
  if (window.scrollY > window.innerHeight * 0.6) {
    botaoTopo.classList.add('visivel');
  } else {
    botaoTopo.classList.remove('visivel');
  }
}

if (botaoTopo) {
  window.addEventListener('scroll', mostrarBotaoTopo);
  mostrarBotaoTopo();

  botaoTopo.addEventListener('click', function (evento) {
    evento.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

var camposAno = document.querySelectorAll('[data-ano]');

for (var i = 0; i < camposAno.length; i++) {
  camposAno[i].textContent = new Date().getFullYear();
}

var secoesDoMenu = [
  { link: 'inteligencia-artificial.html', secoes: '[aria-labelledby="ia-titulo"], .secao--telas' },
  { link: 'modulos.html',                 secoes: '#modulos' },
  { link: 'fiscal-financeiro.html',       secoes: '[aria-labelledby="ff-titulo"]' },
  { link: 'integracoes.html',             secoes: '[aria-labelledby="int-titulo"]' },
  { link: 'tecnologia.html',              secoes: '[aria-labelledby="seg-titulo"], #evolucao' },
  { link: 'contato.html',                 secoes: '.secao--chamada, .footer' }
];

function marcarMenu() {
  var meioDaTela = window.innerHeight * 0.45;

  for (var i = 0; i < secoesDoMenu.length; i++) {
    var link = document.querySelector('.nav__link[href="' + secoesDoMenu[i].link + '"]');
    var secoes = document.querySelectorAll(secoesDoMenu[i].secoes);
    var estaNaTela = false;

    for (var j = 0; j < secoes.length; j++) {
      var posicao = secoes[j].getBoundingClientRect();
      if (posicao.top <= meioDaTela && posicao.bottom > meioDaTela) {
        estaNaTela = true;
      }
    }

    if (estaNaTela) {
      link.classList.add('ativo');
    } else {
      link.classList.remove('ativo');
    }
  }
}

if (document.querySelector('.hero')) {
  window.addEventListener('scroll', marcarMenu);
  marcarMenu();
}

var aviso = document.createElement('div');
aviso.className = 'toast-aviso';
aviso.setAttribute('role', 'status');
aviso.innerHTML = '<strong>Área do Cliente</strong><span>Em desenvolvimento. Em breve você poderá acessar por aqui.</span>';
document.body.appendChild(aviso);

var tempoDoAviso;

function mostrarAviso(evento) {
  evento.preventDefault();
  aviso.classList.add('visivel');

  clearTimeout(tempoDoAviso);
  tempoDoAviso = setTimeout(function () {
    aviso.classList.remove('visivel');
  }, 3500);
}

var linksAreaCliente = document.querySelectorAll('.area-cliente, .footer__links a[href="#"]');

for (var i = 0; i < linksAreaCliente.length; i++) {
  linksAreaCliente[i].addEventListener('click', mostrarAviso);
}

var secoes = document.querySelectorAll('main > section');

function ajustarSecoes() {
  var alturaLivre = window.innerHeight - 77;

  for (var i = 0; i < secoes.length; i++) {
    var conteudo = secoes[i].firstElementChild;
    conteudo.style.zoom = 1;

    var estilo = getComputedStyle(secoes[i]);
    var espaco = alturaLivre - parseFloat(estilo.paddingTop) - parseFloat(estilo.paddingBottom);
    var tamanho = espaco / conteudo.offsetHeight - 0.02;

    if (window.innerWidth > 900 && estilo.minHeight !== '0px' && tamanho < 1 && tamanho > 0.5) {
      conteudo.style.zoom = tamanho;
    }
  }
}

window.addEventListener('resize', ajustarSecoes);
window.addEventListener('load', ajustarSecoes);
ajustarSecoes();
