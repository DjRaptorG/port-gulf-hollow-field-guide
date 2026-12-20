// Port Gulf Hollow field guide: small helpers, no trackers.
(function () {
  // Back-to-top button appears after scrolling down.
  var btn = document.createElement("button");
  btn.className = "to-top";
  btn.textContent = "^ TOP";
  btn.setAttribute("aria-label", "Back to top");
  document.body.appendChild(btn);

  function onScroll() {
    btn.classList.toggle("show", window.scrollY > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Tapping the hollow trunk section gives a little knock sound.
  var hollow = document.getElementById("hollow");
  if (hollow && window.AudioContext) {
    hollow.addEventListener("click", function () {
      try {
        var ctx = new AudioContext();
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = 180;
        gain.gain.setValueAtTime(0.25, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.27);
      } catch (e) { /* audio is optional */ }
    });
  }
})();
