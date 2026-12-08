/* app.js — UI wiring: upload, controls, rendering, download, character demo, feedback form. */
(() => {
    // ====== SET YOUR FORMSPREE ENDPOINT HERE ======
    const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xbgdezdw';
    // ==============================================
  
    const MAX_BYTES = 15 * 1024 * 1024, MAX_DIM = 1200;
    const TYPES = ['image/png', 'image/jpeg', 'image/webp'];
    const $ = (s) => document.querySelector(s);
    const origC = $('#orig'), outC = $('#out'), msg = $('#msg');
    const state = { src: null, reflect: 'none', compose: 'none' };
  
    function say(el, text, kind) { el.textContent = text; el.className = 'note ' + (kind || ''); }
  
    // ---------- Loading ----------
    async function loadFile(file) {
      if (!file) return;
      if (!TYPES.includes(file.type)) return say(msg, 'Unsupported file. Please choose a PNG, JPG or WebP image.', 'err');
      if (file.size > MAX_BYTES) return say(msg, 'That file is over 15 MB. Please choose a smaller image.', 'err');
      try { setBitmap(await createImageBitmap(file)); }
      catch { say(msg, 'That image could not be read. It may be corrupted.', 'err'); }
    }
  
    function setBitmap(bmp) {
      const s = Math.min(1, MAX_DIM / Math.max(bmp.width, bmp.height)); // downscale big images
      const w = Math.max(1, Math.round(bmp.width * s)), h = Math.max(1, Math.round(bmp.height * s));
      origC.width = w; origC.height = h;
      const ctx = origC.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(bmp, 0, 0, w, h);
      const d = ctx.getImageData(0, 0, w, h);
      state.src = { w, h, data: d.data };
      if (bmp.close) bmp.close();
      say(msg, s < 1 ? `Loaded (scaled down to ${w}×${h}).` : `Loaded ${w}×${h}.`, 'ok');
      $('#download').disabled = false;
      render();
    }
  
    function makeSample() { // deliberately asymmetric so flips are obvious
      const c = document.createElement('canvas'); c.width = 900; c.height = 600;
      const x = c.getContext('2d');
      const g = x.createLinearGradient(0, 0, 900, 600); g.addColorStop(0, '#5eead4'); g.addColorStop(1, '#6d28d9');
      x.fillStyle = g; x.fillRect(0, 0, 900, 600);
      x.fillStyle = '#f472b6'; x.beginPath(); x.arc(220, 170, 110, 0, 7); x.fill();
      x.fillStyle = '#fde68a'; x.beginPath(); x.moveTo(520, 520); x.lineTo(820, 520); x.lineTo(700, 250); x.fill();
      x.fillStyle = '#fff'; x.font = 'bold 120px system-ui,sans-serif'; x.fillText('R F', 80, 470);
      createImageBitmap(c).then(setBitmap);
    }
  
    // ---------- Rendering ----------
    function render() {
      if (!state.src) return;
      const img = Reflect.compose(Reflect.reflect(state.src, state.reflect), state.compose);
      outC.width = img.w; outC.height = img.h;
      outC.getContext('2d').putImageData(new ImageData(img.data, img.w, img.h), 0, 0);
    }
  
    // ---------- Controls ----------
    document.querySelectorAll('.seg').forEach((seg) => seg.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      seg.querySelectorAll('button').forEach((o) => o.setAttribute('aria-pressed', o === b));
      state[seg.dataset.group] = b.dataset.v;
      render();
    }));
  
    $('#pick').onclick = () => $('#file').click();
    $('#file').onchange = (e) => { loadFile(e.target.files[0]); e.target.value = ''; };
    $('#sample').onclick = makeSample;
    const drop = $('#drop');
    ['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('over'); }));
    ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
    drop.addEventListener('drop', (e) => loadFile(e.dataTransfer.files[0]));
  
    // ---------- Download ----------
    $('#download').onclick = () => {
      const type = $('#fmt').value, ext = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[type];
      let c = outC;
      if (type === 'image/jpeg') { // JPG has no transparency; flatten onto white
        c = document.createElement('canvas'); c.width = outC.width; c.height = outC.height;
        const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(outC, 0, 0);
      }
      c.toBlob((blob) => {
        if (!blob) return say(msg, 'Could not export this image. Try PNG.', 'err');
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'mirrorline.' + ext; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      }, type, 0.92);
    };
  
    // ---------- Character demo (your Java main() grid) ----------
    const grid = ['#x###', '# ^ #', '# E #', '*0/0|', '- | -', '# O #', '###y#'].map((r) => [...r]);
    const R = Reflect.chars;
    [['Original', grid], ['Horizontal', R.horizontal(grid)], ['Vertical', R.vertical(grid)], ['Both', R.vertical(R.horizontal(grid))]]
      .forEach(([t, g]) => {
        const f = document.createElement('figure'), c = document.createElement('figcaption'), p = document.createElement('pre');
        c.textContent = t; p.textContent = R.toText(g); f.append(c, p); $('#ascii').append(f);
      });
  
    // ---------- Feedback form ----------
    const form = $('#fbform'), status = $('#fbstatus'), send = $('#send');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (FORMSPREE_ENDPOINT.includes('YOUR_FORM_ID')) return say(status, 'The feedback form is not configured yet (missing Formspree endpoint).', 'err');
      send.disabled = true; say(status, 'Sending…');
      try {
        const r = await fetch(FORMSPREE_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (r.ok) { say(status, 'Thank you! Your feedback was sent.', 'ok'); form.reset(); }
        else { const d = await r.json().catch(() => ({})); say(status, (d.errors && d.errors.map((x) => x.message).join(', ')) || 'Something went wrong. Please try again.', 'err'); }
      } catch { say(status, 'Network error. Check your connection and try again.', 'err'); }
      finally { send.disabled = false; }
    });
  })();