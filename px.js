/* Cookies e Píxel da Meta.
   O píxel só carrega depois de a pessoa aceitar. Não enviamos à Meta o nome da criança nem o email:
   só que houve uma visita, um clique em pagar e uma compra (valor 9,99 €). */
(function () {
  var PIXEL_ID = '1182380737799967';
  var KEY = 'rp_cookies';
  var queue = [];
  var loaded = false;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function load() {
    if (loaded || !PIXEL_ID) return;
    loaded = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s)
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
    queue.splice(0).forEach(function (a) { fbq.apply(null, a); });
  }

  /* rpTrack('InitiateCheckout') — fica em espera até haver consentimento */
  window.rpTrack = function () {
    var a = ['track'].concat([].slice.call(arguments));
    if (loaded) fbq.apply(null, a); else queue.push(a);
  };

  function banner() {
    if (document.getElementById('ck')) return;
    var css = document.createElement('style');
    css.textContent =
      '#ck{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:560px;margin:0 auto;background:#fff;color:#1b1515;' +
      'border:1px solid #e7e1df;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.25);padding:18px 18px 16px;font:15px/1.5 "Albert Sans",system-ui,sans-serif}' +
      '#ck p{margin:0 0 12px}#ck a{color:#9e1b24}#ck .b{display:flex;gap:10px}' +
      '#ck button{flex:1;min-height:44px;border-radius:999px;font:600 15px/1 "Albert Sans",system-ui,sans-serif;cursor:pointer;border:1px solid #9e1b24}' +
      '#ck .y{background:#9e1b24;color:#fff}#ck .n{background:#fff;color:#9e1b24}';
    document.head.appendChild(css);
    var d = document.createElement('div');
    d.id = 'ck'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookies');
    d.innerHTML = '<p>Usamos cookies da Meta (Facebook e Instagram) para saber se os nossos anúncios funcionam. ' +
      'Não lhes enviamos o nome da criança nem o teu email. <a href="termos.html#cookies">Saber mais</a></p>' +
      '<div class="b"><button class="n" type="button">Recusar</button><button class="y" type="button">Aceitar</button></div>';
    document.body.appendChild(d);
    d.querySelector('.y').onclick = function () { set('sim'); d.remove(); load(); };
    d.querySelector('.n').onclick = function () { set('nao'); d.remove(); };
  }

  /* link "Cookies" no rodapé volta a mostrar a escolha */
  window.rpCookies = function () { set(''); banner(); };

  function start() {
    if (!PIXEL_ID) return;
    var c = get();
    if (c === 'sim') load();
    else if (c !== 'nao') banner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
