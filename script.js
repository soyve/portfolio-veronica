/* =============================================
   PORTFÓLIO — VERÔNICA BARBOZA
   script.js — JavaScript puro (sem frameworks)
   Funcionalidades:
     1. Animação de entrada (IntersectionObserver)
     2. Validação do formulário de contato
     3. Modal de confirmação de envio
     4. Alternância de tema claro / escuro
     5. Menu mobile (hambúrguer)
============================================= */


/* -----------------------------------------------
   1. ANIMAÇÃO DE ENTRADA (fade-up)
   Usa IntersectionObserver para adicionar a classe
   'visible' quando o elemento entra na viewport.
----------------------------------------------- */
const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // para de observar após animar
    }
  });
}, { threshold: 0.12 });

// Aplica o observer em todos os elementos com classe fade-up
document.querySelectorAll('.fade-up').forEach(function(el) {
  observer.observe(el);
});


/* -----------------------------------------------
   2. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
   Verifica se os campos estão preenchidos e se o
   e-mail tem formato válido (usuario@dominio.com).
   Retorna false para impedir o envio real (simulação).
----------------------------------------------- */
function validarFormulario(event) {
  event.preventDefault(); // impede recarregamento da página

  var nome      = document.getElementById('nome');
  var email     = document.getElementById('email');
  var mensagem  = document.getElementById('mensagem');
  var valido    = true;

  // Limpa erros anteriores antes de revalidar
  limparErros();

  /* --- Validação do campo Nome --- */
  if (nome.value.trim() === '') {
    mostrarErro('erro-nome', 'Por favor, informe seu nome.');
    nome.focus();
    valido = false;
  }

  /* --- Validação do campo E-mail --- */
  if (email.value.trim() === '') {
    mostrarErro('erro-email', 'Por favor, informe seu e-mail.');
    if (valido) email.focus();
    valido = false;
  } else if (!emailValido(email.value.trim())) {
    // Formato inválido: deve conter @ e domínio
    mostrarErro('erro-email', 'Informe um e-mail válido (ex: nome@dominio.com).');
    if (valido) email.focus();
    valido = false;
  }

  /* --- Validação do campo Mensagem --- */
  if (mensagem.value.trim() === '') {
    mostrarErro('erro-mensagem', 'Por favor, escreva sua mensagem.');
    if (valido) mensagem.focus();
    valido = false;
  }

  /* --- Se todos os campos são válidos: simula envio --- */
  if (valido) {
    // Limpa os campos do formulário
    document.getElementById('formContato').reset();
    // Exibe o modal de confirmação
    abrirModal();
  }

  return false; // garante que o formulário não seja enviado
}

/* Verifica formato de e-mail com expressão regular */
function emailValido(valor) {
  var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(valor);
}

/* Exibe mensagem de erro abaixo do campo */
function mostrarErro(idSpan, texto) {
  var span = document.getElementById(idSpan);
  if (span) {
    span.textContent = texto;
    span.style.display = 'block';
  }
}

/* Remove todas as mensagens de erro */
function limparErros() {
  var erros = document.querySelectorAll('.field-error');
  erros.forEach(function(el) {
    el.textContent = '';
    el.style.display = 'none';
  });
}


/* -----------------------------------------------
   3. MODAL DE CONFIRMAÇÃO
   Exibe e fecha o modal após envio do formulário.
----------------------------------------------- */
function abrirModal() {
  var overlay = document.getElementById('modalOverlay');
  overlay.classList.add('ativo');
  document.body.style.overflow = 'hidden'; // bloqueia scroll da página
}

function fecharModal() {
  var overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('ativo');
  document.body.style.overflow = ''; // libera scroll
}

/* Fecha o modal também ao pressionar a tecla Escape */
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') fecharModal();
});


/* -----------------------------------------------
   4. ALTERNÂNCIA DE TEMA CLARO / ESCURO
   JavaScript modifica o atributo data-theme no <body>.
   O CSS aplica variáveis diferentes para cada tema.
----------------------------------------------- */
function alternarTema() {
  var body   = document.body;
  var btn    = document.getElementById('btnTema');
  var temaAtual = body.getAttribute('data-theme');

  if (temaAtual === 'dark') {
    // Muda para claro
    body.removeAttribute('data-theme');
    btn.textContent = '🌙';
    localStorage.setItem('tema', 'light'); // salva preferência
  } else {
    // Muda para escuro
    body.setAttribute('data-theme', 'dark');
    btn.textContent = '☀️';
    localStorage.setItem('tema', 'dark');
  }
}

/* Recupera tema salvo ao carregar a página */
(function() {
  var temaSalvo = localStorage.getItem('tema');
  if (temaSalvo === 'dark') {
    document.body.setAttribute('data-theme', 'dark');
    var btn = document.getElementById('btnTema');
    if (btn) btn.textContent = '☀️';
  }
})();


/* -----------------------------------------------
   5. MENU MOBILE (HAMBÚRGUER)
   Mostra/esconde o menu em telas pequenas.
   O botão hambúrguer alterna a classe 'aberto'.
----------------------------------------------- */
function toggleMenu() {
  var links      = document.getElementById('nav-links');
  var hamburger  = document.getElementById('hamburger');
  links.classList.toggle('aberto');
  hamburger.classList.toggle('ativo');
}

/* Fecha o menu ao clicar em um link (chamado pelo onclick nas âncoras) */
function fecharMenu() {
  var links      = document.getElementById('nav-links');
  var hamburger  = document.getElementById('hamburger');
  links.classList.remove('aberto');
  hamburger.classList.remove('ativo');
}
