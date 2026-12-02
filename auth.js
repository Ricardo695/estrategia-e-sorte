/* Módulo de acesso do Aplicativo Estratégia e Sorte.
   - E-mails e senhas NUNCA ficam escritos no site: só "impressões digitais"
     (hash SHA-256 do e-mail e PBKDF2 da senha, com sal individual).
   - A lista de usuários fica em usuarios.js e é lida da internet a cada
     abertura, então bloquear ou vencer um acesso vale na hora.
   - Os parâmetros abaixo precisam ser IGUAIS aos da ferramenta gerar-acesso.html. */
(function () {
  const ITER = 150000;
  const SESSION = 'es-sessao';
  const TRIES = 'es-tentativas';
  const enc = new TextEncoder();
  const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  const cfg = () => window.ES_CONFIG || {};
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  function normEmail(e) { return String(e || '').trim().toLowerCase(); }
  function normSenha(s) { return String(s || '').trim().toUpperCase(); }
  function senhaValida(s) { return /^[A-Z0-9]{4}$/.test(normSenha(s)); }
  function emailValido(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normEmail(e)); }

  async function chaveEmail(email) {
    return hex(await crypto.subtle.digest('SHA-256', enc.encode('estrategia-e-sorte|' + normEmail(email))));
  }
  async function hashSenha(senha, salHex) {
    const sal = new Uint8Array(salHex.match(/../g).map(h => parseInt(h, 16)));
    const key = await crypto.subtle.importKey('raw', enc.encode(normSenha(senha)), 'PBKDF2', false, ['deriveBits']);
    return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: sal, iterations: ITER }, key, 256));
  }

  /* Lê usuarios.js direto da internet (sem cache). */
  function carregarUsuarios() {
    return new Promise((ok, falha) => {
      const s = document.createElement('script');
      s.src = 'usuarios.js?t=' + Date.now();
      s.onload = () => { s.remove(); Array.isArray(window.ES_USUARIOS) ? ok(window.ES_USUARIOS) : falha(new Error('lista')); };
      s.onerror = () => { s.remove(); falha(new Error('rede')); };
      document.head.appendChild(s);
    });
  }

  function hoje() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function situacao(u) {
    if (!u) return 'nao-encontrado';
    if (u.ativo === false) return 'bloqueado';
    if (u.validade && u.validade < hoje()) return 'vencido';
    return 'ok';
  }

  function bloqueadoAte() {
    const t = store.get(TRIES);
    return t && t.ate && t.ate > Date.now() ? t.ate : 0;
  }
  function registrarErro() {
    const max = cfg().maxTentativas || 5, min = cfg().minutosBloqueio || 5;
    const t = store.get(TRIES) || { n: 0 };
    t.n = (t.n || 0) + 1;
    if (t.n >= max) { t.ate = Date.now() + min * 60000; t.n = 0; }
    store.set(TRIES, t);
    return t.ate ? 0 : max - t.n;
  }

  async function entrar(email, senha) {
    if (!window.isSecureContext || !crypto.subtle) return { ok: false, msg: 'Abra o aplicativo pelo endereço https (o link publicado), não pelo arquivo.' };
    const b = bloqueadoAte();
    if (b) return { ok: false, msg: 'Muitas tentativas. Tente de novo às ' + new Date(b).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + '.' };
    if (!emailValido(email)) return { ok: false, msg: 'Digite um e-mail válido.' };
    if (!senhaValida(senha)) return { ok: false, msg: 'A senha tem exatamente 4 caracteres, letras e/ou números.' };
    let lista;
    try { lista = await carregarUsuarios(); } catch (e) { return { ok: false, msg: 'Sem conexão com a internet. O aplicativo precisa de internet para entrar.' }; }
    const k = await chaveEmail(email);
    const u = [...lista].reverse().find(x => x && x.k === k); // a linha mais nova vale
    const h = u && u.s ? await hashSenha(senha, u.s) : await hashSenha(senha, '00'.repeat(16));
    if (!u || h !== u.h) {
      const rest = registrarErro();
      return { ok: false, msg: 'E-mail ou senha incorretos.' + (rest > 0 && rest <= 2 ? ' Restam ' + rest + ' tentativa(s).' : rest === 0 ? ' Acesso bloqueado por alguns minutos.' : '') };
    }
    const sit = situacao(u);
    if (sit === 'bloqueado') return { ok: false, msg: 'Este acesso está bloqueado. ' + (cfg().contatoSuporte || '') };
    if (sit === 'vencido') return { ok: false, msg: 'Seu acesso venceu em ' + u.validade.split('-').reverse().join('/') + '. ' + (cfg().contatoSuporte || '') };
    store.del(TRIES);
    store.set(SESSION, { k, email: normEmail(email), nome: u.nome || '', validade: u.validade || '', t: Date.now() });
    return { ok: true };
  }

  /* Confere a sessão contra a lista atual (online). */
  async function verificar() {
    const s = store.get(SESSION);
    if (!s || !s.k) return { ok: false, motivo: 'sem-sessao' };
    let lista;
    try { lista = await carregarUsuarios(); } catch (e) { return { ok: false, motivo: 'offline' }; }
    const u = [...lista].reverse().find(x => x && x.k === s.k);
    const sit = situacao(u);
    if (sit !== 'ok') { store.del(SESSION); return { ok: false, motivo: sit }; }
    s.nome = u.nome || ''; s.validade = u.validade || '';
    store.set(SESSION, s);
    return { ok: true, usuario: s };
  }

  function sair() { store.del(SESSION); }

  window.ES_AUTH = { entrar, verificar, sair, sessao: () => store.get(SESSION), senhaValida, emailValido, chaveEmail, hashSenha };
})();
