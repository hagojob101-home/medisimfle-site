// 메디심플 static site: chips, Instagram filter, pointer motion, inquiry forms
const TO = 'https://formsubmit.co/ajax/contact@simfle.ai';

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-chip]');
  if (!b) return;
  const on = b.parentElement.querySelector('[aria-pressed="true"]');
  if (!on || on === b) return;
  [on.style.cssText, b.style.cssText] = [b.style.cssText, on.style.cssText];
  on.setAttribute('aria-pressed', 'false');
  b.setAttribute('aria-pressed', 'true');
  const v = b.dataset.chip, tiles = document.querySelectorAll('a.tile[data-f]');
  if (v === '릴스' || v === '게시물') tiles.forEach((t) => (t.style.aspectRatio = v === '릴스' ? '9/16' : '1/1'));
  else if (tiles.length && b.closest('div').querySelectorAll('[data-chip]').length > 2) tiles.forEach((t) => (t.hidden = v !== '전체' && t.dataset.f !== v));
});

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('[data-move]').forEach((el) => el.addEventListener('mousemove', (e) => {
    const s = el.style, r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (el.dataset.move === 'win') {
      s.setProperty('--mx', ((e.clientX / innerWidth - 0.5) * -28).toFixed(1) + 'px');
      s.setProperty('--my', ((e.clientY / innerHeight - 0.5) * -18).toFixed(1) + 'px');
      s.setProperty('--cx', e.clientX + 'px');
      s.setProperty('--cy', e.clientY + 'px');
    } else {
      s.setProperty('--cx', x + 'px');
      s.setProperty('--cy', y + 'px');
      s.setProperty('--tx', ((x / r.width - 0.5) * -20).toFixed(1) + 'px');
    }
  }, { passive: true }));
}

document.querySelectorAll('[data-editing] form').forEach((f) => {
  const box = f.parentElement, done = box.previousElementSibling, btn = f.querySelector('[type=submit]');
  const msg = Object.assign(document.createElement('p'), { role: 'alert', style: 'margin:0;font-size:15px;color:#F87171' });
  btn.after(msg);
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(f));
    data['유형'] = f.querySelector('[aria-pressed="true"]')?.dataset.chip || '';
    data._subject = '[메디심플] ' + (location.pathname.includes('creator') ? '크리에이터 지원' : '광고 문의') + ' · ' + data['유형'];
    data._template = 'table';
    btn.disabled = true; msg.textContent = '';
    try {
      const r = await fetch(TO, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error(r.status);
      f.reset(); box.hidden = true; done.hidden = false; done.querySelector('p').focus?.();
    } catch {
      msg.textContent = '전송에 실패했습니다. 잠시 후 다시 시도하시거나 contact@simfle.ai로 보내주세요.';
    } finally { btn.disabled = false; }
  });
  done.querySelector('[data-reset]')?.addEventListener('click', () => { done.hidden = true; box.hidden = false; f.querySelector('input,textarea').focus(); });
});
