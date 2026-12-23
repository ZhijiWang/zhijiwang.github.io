'use strict';
(() => {
  const video = document.getElementById('portrait');
  const cover = document.querySelector('.start-film');
  const caption = document.getElementById('selected-edition');
  const standalone = document.getElementById('open-film');
  const list = document.querySelectorAll('.takes a');
  for (const link of list) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (link.getAttribute('aria-current') === 'true') {
        if (video.paused) {
          if (video.ended) video.currentTime = 0;
          video.play().catch(() => { video.controls = true; cover.hidden = true; });
        }
      } else {
        video.pause();
        const name = link.querySelector('span').textContent;
        const runtime = link.querySelector('time').textContent;
        const file = link.getAttribute('href');
        const poster = link.dataset.cover;
        list.forEach(item => item.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'true');
        video.poster = poster;
        video.src = file;
        video.setAttribute('aria-label', 'Dry Down · ' + name);
        standalone.setAttribute('href', file);
        caption.textContent = name + ' · Instrumental sound, no speech';
        cover.querySelector('img').src = poster;
        cover.querySelector('time').textContent = runtime;
        cover.setAttribute('aria-label', 'Play Dry Down · ' + name + ', ' + runtime);
        cover.hidden = false;
        video.controls = false;
        video.load();
        cover.click();
      }
      const frame = video.getBoundingClientRect();
      if (frame.top < 0 || frame.bottom > innerHeight) video.scrollIntoView({block:'center'});
    });
  }
})();
