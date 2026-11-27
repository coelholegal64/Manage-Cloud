var temaSalvo = localStorage.getItem('tema');

if (temaSalvo === 'escuro') {
  document.documentElement.classList.add('escuro');
}
