var cabecalho = '';
cabecalho += '<header class="header">';
cabecalho += '  <div class="container header__inner">';
cabecalho += '    <a class="logo" href="index.html" aria-label="ManageCloud — página inicial"><img class="logo__img" src="imagens/logo-manage-cloud.png" alt="" width="254" height="30"></a>';
cabecalho += '    <nav class="nav" id="menu-principal" aria-label="Menu principal">';
cabecalho += '      <ul class="nav__lista">';
cabecalho += '        <li><a class="nav__link" href="modulos.html">Módulos</a></li>';
cabecalho += '        <li><a class="nav__link" href="inteligencia-artificial.html"><span class="nav__longo">Inteligência Artificial</span><span class="nav__curto">IA</span></a></li>';
cabecalho += '        <li><a class="nav__link" href="fiscal-financeiro.html"><span class="nav__longo">Fiscal e Financeiro</span><span class="nav__curto">Fiscal</span></a></li>';
cabecalho += '        <li><a class="nav__link" href="integracoes.html">Integrações</a></li>';
cabecalho += '        <li><a class="nav__link" href="tecnologia.html">Tecnologia</a></li>';
cabecalho += '        <li><a class="nav__link" href="contato.html">Contato</a></li>';
cabecalho += '      </ul>';
cabecalho += '      <div class="nav__acoes">';
cabecalho += '        <button class="tema-toggle" type="button" aria-label="Ativar tema escuro" title="Tema escuro" aria-pressed="false"><i class="icone icone--lua fa-regular fa-moon" aria-hidden="true"></i><i class="icone icone--sol fa-regular fa-sun" aria-hidden="true"></i></button>';
cabecalho += '        <a class="area-cliente" href="#" title="Link do sistema a definir"><i class="icone fa-regular fa-user" aria-hidden="true"></i>Área&nbsp;do&nbsp;Cliente</a>';
cabecalho += '        <a class="btn btn--primario btn--pequeno" href="contato.html">Solicitar demonstração</a>';
cabecalho += '      </div>';
cabecalho += '    </nav>';
cabecalho += '    <button class="menu-toggle" type="button" aria-controls="menu-principal" aria-expanded="false" aria-label="Abrir menu"><i class="icone fa-solid fa-bars" aria-hidden="true"></i></button>';
cabecalho += '  </div>';
cabecalho += '</header>';

document.write(cabecalho);

var paginaAtual = location.pathname.split('/').pop();

if (paginaAtual.indexOf('modulo-') === 0) {
  paginaAtual = 'modulos.html';
}

var linksDoMenu = document.querySelectorAll('.nav__link');

for (var i = 0; i < linksDoMenu.length; i++) {
  if (linksDoMenu[i].getAttribute('href') === paginaAtual) {
    linksDoMenu[i].setAttribute('aria-current', 'page');
  }
}
