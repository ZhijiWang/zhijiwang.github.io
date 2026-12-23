'use strict';

const players = [...document.querySelectorAll('.screen video')];
const film = document.getElementById('portrait');

function playFrom(video, seconds) {
  video.nextElementSibling.hidden = true;
  video.controls = true;
  video.focus({preventScroll: true});
  video.currentTime = seconds;
  video.play().catch(() => {
    // Keep browser controls available if another gesture is required.
    video.controls = true;
  });
}

for (const video of players) {
  const cover = video.nextElementSibling;
  const reset = () => {
    if (document.fullscreenElement || video.webkitDisplayingFullscreen) return;
    video.controls = false;
    cover.hidden = false;
  };
  if (video.paused && video.currentTime === 0) reset();
  cover.addEventListener('click', () => playFrom(video, 0));
  video.addEventListener('play', () => {
    cover.hidden = true;
    video.controls = true;
    for (const other of players) {
      if (other !== video && !other.paused) other.pause();
    }
  });
  video.addEventListener('ended', reset);
  video.addEventListener('error', () => {
    cover.hidden = true;
    video.controls = true;
  });
}

for (const link of document.querySelectorAll('[data-seek]')) {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    playFrom(film, Number(link.dataset.seek));
    film.scrollIntoView({block: 'center'});
  });
}
