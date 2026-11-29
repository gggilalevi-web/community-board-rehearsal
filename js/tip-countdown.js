// Stub. Replaced by its feature session; keep the global name and init signature.
window.TipCountdown = {
  init: function (tipRoot, countdownRoot, data) {
    [tipRoot, countdownRoot].forEach(function (root) {
      if (root) root.innerHTML = '<p class="placeholder">בקרוב</p>';
    });
  }
};
