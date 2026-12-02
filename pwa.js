/* Instalação do aplicativo (computador e celular) e registro do service worker. */
(function () {
  let pedido = null;
  const botoes = [];
  const instalado = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);

  function atualizar() {
    for (const b of botoes) {
      const mostrar = !instalado() && (pedido || ios);
      b.classList.toggle('on', !!mostrar);
      b.hidden = !mostrar;
    }
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); pedido = e; atualizar(); });
  addEventListener('appinstalled', () => { pedido = null; atualizar(); });

  window.ES_PWA = {
    botao(el) {
      if (!el) return;
      botoes.push(el);
      el.addEventListener('click', async () => {
        if (pedido) {
          pedido.prompt();
          try { await pedido.userChoice; } catch (e) {}
          pedido = null; atualizar();
        } else if (ios) {
          el.textContent = 'No iPhone: toque em Compartilhar e depois em "Adicionar à Tela de Início"';
        }
      });
      atualizar();
    }
  };
})();
