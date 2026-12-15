/* ==========================================================
   VIDEO-KNAPPER
   ----------------------------------------------------------
   Videoerne starter uden lyd (det kræver browseren, når en
   video afspiller af sig selv). Knapperne lader den besøgende
   selv VÆLGE at slå lyden til eller se videoen i fuld skærm.

   Brug i HTML (inde i den figure, hvor videoen ligger):
     <div class="video-knapper">
       <button type="button" class="video-knap" data-handling="lyd" aria-pressed="false">Slå lyd til</button>
       <button type="button" class="video-knap" data-handling="fuldskaerm">Fuld skærm</button>
     </div>
   ========================================================== */

document.querySelectorAll('.video-knapper').forEach(function (knapper) {
  var video = knapper.parentElement.querySelector('video');
  var lydKnap = knapper.querySelector('[data-handling="lyd"]');
  var fuldKnap = knapper.querySelector('[data-handling="fuldskaerm"]');

  /* 1. Lyd til / fra */
  lydKnap.addEventListener('click', function () {
    video.muted = !video.muted;

    /* Slår man lyden til, starter videoen forfra, så man hører det hele */
    if (!video.muted) {
      video.currentTime = 0;
      video.play();
    }

    lydKnap.textContent = video.muted ? 'Slå lyd til' : 'Slå lyd fra';
    lydKnap.setAttribute('aria-pressed', String(!video.muted));
  });

  /* 2. Fuld skærm */
  fuldKnap.addEventListener('click', function () {
    if (video.requestFullscreen) {
      video.requestFullscreen();
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen(); /* iPhone */
    }
  });

  /* I fuld skærm får man videoens egne knapper (pause, lydstyrke, spol) */
  document.addEventListener('fullscreenchange', function () {
    video.controls = document.fullscreenElement === video;
  });
});
