/* Botón flotante de correo (el globo de texto, solo en la portada) y envío del formulario de /contacto/. */
(() => {
  const aqui = location.pathname;
  if (!/^\/(contacto|privacidad)\//.test(aqui)) {
    const leer = () => { try { return localStorage.getItem('aviso-contacto'); } catch { return null; } };
    const css = document.createElement('style');
    css.textContent = `.fcto{position:fixed;right:22px;bottom:22px;z-index:35;font:800 16px/1.35 Nunito,system-ui,sans-serif;color:#1d1b2e}
.fcto a{color:inherit;text-decoration:none}
.fcto .fb{width:66px;height:66px;border-radius:50%;background:#ffd84d;border:3px solid #1d1b2e;box-shadow:0 5px 0 #1d1b2e;display:grid;place-items:center;box-sizing:border-box}
.fcto .fb:hover{transform:translateY(-2px)}
.fcto :focus-visible{outline:3px solid #0369a1;outline-offset:3px}
.fcto .fg{position:absolute;right:0;bottom:84px;width:226px;box-sizing:border-box;background:#fff;border:3px solid #1d1b2e;border-radius:18px;box-shadow:0 5px 0 #1d1b2e;padding:12px 38px 12px 16px}
.fcto button{position:absolute;right:3px;top:3px;width:32px;height:32px;padding:0;border:0;background:none;font:800 20px/1 Nunito,sans-serif;color:inherit;cursor:pointer}
@media(max-width:700px){.fcto{right:14px;bottom:14px}.fcto .fb{width:54px;height:54px}.fcto .fg{display:none}}
@media print{.fcto{display:none}}`;
    const d = document.createElement('div');
    d.className = 'fcto';
    d.innerHTML = `${aqui !== '/' || leer() ? '' : '<div class="fg"><a href="/contacto/">¿Dudas o sugerencias? Escríbeme</a><button type="button" aria-label="Cerrar aviso">×</button></div>'}<a class="fb" href="/contacto/" aria-label="Escríbeme" title="Escríbeme"><svg width="32" height="32" viewBox="0 0 24 24" fill="#fff" stroke="#1d1b2e" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M3.5 7l8.5 6.5L20.5 7" fill="none"/></svg></a>`;
    document.head.append(css);
    document.body.append(d);
    d.querySelector('button')?.addEventListener('click', () => { d.querySelector('.fg').remove(); try { localStorage.setItem('aviso-contacto', '1'); } catch {} });
  }

  const f = document.getElementById('contacto');
  if (!f) return;
  try { const r = new URL(document.referrer); if (r.origin === location.origin) f.pagina.value = r.pathname; } catch {}
  const boton = f.querySelector('button'), aviso = f.querySelector('.ctm');
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    boton.disabled = true; boton.textContent = 'Enviando…'; aviso.textContent = '';
    try {
      const r = await fetch(f.action, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) });
      if (!r.ok) throw new Error(r.status);
      f.reset();
      aviso.textContent = '¡Mensaje enviado! Te responderé por correo.';
      window.goatcounter?.count?.({ path: 'contacto-enviado', title: 'Contacto: mensaje enviado', event: true });
    } catch {
      aviso.textContent = 'No se ha podido enviar. Tu mensaje sigue aquí: espera un momento y vuelve a intentarlo.';
    }
    boton.disabled = false; boton.textContent = 'Enviar mensaje';
  });
})();
