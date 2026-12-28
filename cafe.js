// Antes de descargar o ver el codigo, pregunta si quieren invitar un cafe. Sin JavaScript, los enlaces funcionan igual.
(() => {
  const d = document.createElement('dialog'); if (!d.showModal) return;
  d.setAttribute('aria-labelledby', 'c-t');
  d.innerHTML = '<style>#cafe-aviso{border:0;border-radius:18px;padding:30px;width:min(440px,calc(100vw - 32px));color:#10221c;box-shadow:0 24px 70px #0006}#cafe-aviso::backdrop{background:#0b3b2ecc}#cafe-aviso h2{font-size:26px;margin-right:36px}#cafe-aviso .bs{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}#cafe-aviso button{font:inherit;font-weight:700;border-radius:12px;padding:13px 20px;cursor:pointer;border:2px solid #4fe39a;background:#4fe39a;color:#0b3b2e;flex:1 1 auto}#cafe-aviso button:hover{background:#7cf0b7}#cafe-aviso #c-no{background:#fff;border-color:#b5cabf}#cafe-aviso #c-no:hover{background:#eef6f1}#cafe-aviso #c-x{position:absolute;top:14px;right:14px;width:44px;height:44px;padding:0;border:0;background:none;font-size:24px;font-weight:400}</style><button type="button" id="c-x" aria-label="Cerrar">×</button><h2 id="c-t">¿Me invitas un café?</h2><p>Es voluntario y me ayuda a seguir creando. <span id="c-q"></span></p><div class="bs"><button type="button" id="c-si">Sí, invitar un café</button><button type="button" id="c-no">No, continuar</button></div><p class="n" id="c-w">Windows puede avisar de que no conoce el programa, porque todavía no está firmado. Si pasa, pulsa Más información y Ejecutar de todas formas.</p>';
  d.id = 'cafe-aviso'; document.body.append(d);
  const WINDOWS = d.querySelector('#c-w').textContent, ANDROID = 'Android te pedirá permiso para instalar apps desde el navegador, porque no viene de una tienda. Lo aceptas una vez y puedes quitarlo después.';
  const $ = i => d.querySelector('#c-' + i); let a = null, pasa = false;
  const seguir = () => { const x = a; d.close(); pasa = true; x.click(); pasa = false };
  document.querySelectorAll('a.baja').forEach(x => x.addEventListener('click', e => {
    if (pasa) return; e.preventDefault(); a = x; const des = x.hasAttribute('download');
    $('q').textContent = des ? 'Elijas lo que elijas, tu descarga empieza.' : 'Elijas lo que elijas, podrás ver el código.'; $('w').hidden = !des; $('w').textContent = /\.apk$/.test(x.href) ? ANDROID : WINDOWS; d.showModal();
  }));
  $('si').onclick = () => { window.open('https://ko-fi.com/fexline', '_blank', 'noopener'); seguir() };
  $('no').onclick = seguir; $('x').onclick = () => d.close();
  d.onclick = e => { if (e.target === d) d.close() };
})();
