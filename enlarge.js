// Click any photo to enlarge it. Arrow keys move between photos, Esc closes.
{
  const pics = [...document.querySelectorAll('.hero img, .shot img, .fig img, .small img, .pair img, .away img')];
  const list = [];           // every picture the viewer can show, in page order
  const box = document.createElement('dialog');
  box.className = 'viewer';
  box.setAttribute('aria-label', 'Enlarged photo');
  box.innerHTML = `<div class="stage"><img alt=""></div>
    <p class="note" aria-live="polite"></p>
    <div class="tools"><button type="button" class="prev">Previous</button><button type="button" class="next-pic">Next</button><button type="button" class="zoom" aria-pressed="false">Zoom in</button><button type="button" class="close">Close</button></div>`;
  document.body.append(box);
  const stage = box.querySelector('.stage'), big = stage.querySelector('img'), note = box.querySelector('.note'), zoomBtn = box.querySelector('.zoom');
  let at = 0, opener = null;

  const zoom = on => {
    box.classList.toggle('in', on);
    zoomBtn.setAttribute('aria-pressed', on);
    zoomBtn.textContent = on ? 'Zoom out' : 'Zoom in';
    if (on) { stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2; stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2; }
  };
  const show = i => {
    at = (i + list.length) % list.length;
    zoom(false);
    big.src = list[at].src; big.alt = list[at].alt; note.textContent = list[at].text;
  };
  const caption = img => {
    const cap = img.closest('figure')?.querySelector('figcaption');
    if (cap && !img.closest('.duo')) return cap.textContent;
    return img.closest('.small li')?.querySelector('h3').textContent || img.alt;
  };

  pics.forEach(img => {
    const start = list.length;
    list.push({ src: img.src, alt: img.alt, text: caption(img) });
    if (img.dataset.more) list.push({ src: new URL(img.dataset.more, document.baseURI).href, alt: img.dataset.moreText, text: img.dataset.moreText });
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'enlarge'; b.setAttribute('aria-label', 'Enlarge photo: ' + img.alt);
    img.before(b); b.append(img);
    b.addEventListener('click', () => { opener = b; show(start); box.showModal(); document.documentElement.style.overflow = 'hidden'; });
  });

  box.querySelector('.prev').addEventListener('click', () => show(at - 1));
  box.querySelector('.next-pic').addEventListener('click', () => show(at + 1));
  box.querySelector('.close').addEventListener('click', () => box.close());
  zoomBtn.addEventListener('click', () => zoom(!box.classList.contains('in')));
  big.addEventListener('click', () => zoom(!box.classList.contains('in')));
  stage.addEventListener('click', e => { if (e.target === stage) box.close(); });
  box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  box.addEventListener('close', () => { document.documentElement.style.overflow = ''; opener?.focus(); });
}
