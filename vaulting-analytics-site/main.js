(function () {
  var menuToggle = document.getElementById('menuToggle');
  var mobileNav = document.getElementById('mobileNav');
  var copyEmailBtn = document.getElementById('copyEmailBtn');
  var toast = document.getElementById('toast');
  var toastTimer = null;

  /* Mobile Navigation */
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Toast & Copy Email */
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2400);
  }

  function fallbackCopy(text) {
    var input = document.createElement('textarea');
    input.value = text;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand('copy');
      showToast('Copied ' + text);
    } catch (e) {
      showToast('Email: ' + text);
    }
    document.body.removeChild(input);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      var email = 'support@skewploy.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () {
            showToast('Copied ' + email);
          },
          function () {
            fallbackCopy(email);
          }
        );
      } else {
        fallbackCopy(email);
      }
    });
  }

  /* 5-Theme Aurora Preview Switcher */
  var themeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-site-theme]'));
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  var themeColors = {
    default: '#070a10',
    midnight: '#040917',
    ember: '#0d0908',
    crimson: '#0b070a',
    light: '#f5f7fb'
  };

  function readCssVar(name, fallback) {
    try {
      var val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return val || fallback;
    } catch (e) {
      return fallback;
    }
  }

  /* Interactive Start-Mark Sync Lab (Imperial & Metric) */
  var avgSlider = document.getElementById('avgTakeoffSlider');
  var targetSlider = document.getElementById('targetTakeoffSlider');
  var avgValEl = document.getElementById('avgTakeoffVal');
  var targetValEl = document.getElementById('targetTakeoffVal');
  var syncBadge = document.getElementById('syncBadge');
  var syncExplanation = document.getElementById('syncExplanation');
  var targetZoneRect = document.getElementById('targetZoneRect');
  var targetPinLine = document.getElementById('targetPinLine');
  var avgDot = document.getElementById('avgDot');
  var deltaBar = document.getElementById('deltaBar');
  var svgTargetLbl = document.getElementById('svgTargetLbl');
  var svgMinTick = document.getElementById('svgMinTick');
  var svgMaxTick = document.getElementById('svgMaxTick');
  var avgMinLabel = document.getElementById('avgMinLabel');
  var avgMaxLabel = document.getElementById('avgMaxLabel');
  var targetMinLabel = document.getElementById('targetMinLabel');
  var targetMaxLabel = document.getElementById('targetMaxLabel');
  var unitButtons = Array.prototype.slice.call(document.querySelectorAll('[data-lab-unit]'));

  if (!avgSlider || !targetSlider) return;

  var unitMode = 'imp';
  var MIN_IN = 138;
  var MAX_IN = 162;

  function formatHalfInch(val) {
    var rounded = Math.round(val * 2) / 2;
    return rounded % 1 === 0 ? String(Math.round(rounded)) : rounded.toFixed(1);
  }

  function formatImperial(inchesTotal) {
    var roundedTotal = Math.round(inchesTotal * 2) / 2;
    var feet = Math.floor(roundedTotal / 12);
    var inches = roundedTotal - feet * 12;
    return feet + "' " + formatHalfInch(inches) + '"';
  }

  function formatMetric(inchesTotal) {
    var meters = (inchesTotal * 0.0254).toFixed(2);
    return meters + ' m';
  }

  function formatValue(inchesTotal) {
    return unitMode === 'met' ? formatMetric(inchesTotal) : formatImperial(inchesTotal);
  }

  function inchesToX(val) {
    return 20 + ((val - MIN_IN) / (MAX_IN - MIN_IN)) * 320;
  }

  function updateTicks() {
    if (unitMode === 'met') {
      if (avgMinLabel) avgMinLabel.textContent = '3.51 m (under)';
      if (avgMaxLabel) avgMaxLabel.textContent = '4.11 m (out)';
      if (targetMinLabel) targetMinLabel.textContent = '3.51 m';
      if (targetMaxLabel) targetMaxLabel.textContent = '4.11 m';
      if (svgMinTick) svgMinTick.textContent = '3.51 m BOX';
      if (svgMaxTick) svgMaxTick.textContent = '4.11 m OUT';
    } else {
      if (avgMinLabel) avgMinLabel.textContent = "11' 6\" (under)";
      if (avgMaxLabel) avgMaxLabel.textContent = "13' 6\" (out)";
      if (targetMinLabel) targetMinLabel.textContent = "11' 6\"";
      if (targetMaxLabel) targetMaxLabel.textContent = "13' 6\"";
      if (svgMinTick) svgMinTick.textContent = "11'6\" BOX";
      if (svgMaxTick) svgMaxTick.textContent = "13'6\" OUT";
    }
  }

  function updateSyncLab() {
    var avg = parseFloat(avgSlider.value);
    var target = parseFloat(targetSlider.value);
    var deltaIn = target - avg;
    var deltaCm = Math.round(deltaIn * 2.54);

    if (avgValEl) avgValEl.textContent = formatValue(avg);
    if (targetValEl) targetValEl.textContent = formatValue(target);

    var tx = inchesToX(target);
    var ax = inchesToX(avg);
    if (targetZoneRect) targetZoneRect.setAttribute('x', String(tx - 12));
    if (targetPinLine) {
      targetPinLine.setAttribute('x1', String(tx));
      targetPinLine.setAttribute('x2', String(tx));
    }
    if (svgTargetLbl) svgTargetLbl.setAttribute('x', String(Math.min(312, Math.max(48, tx))));
    if (avgDot) avgDot.setAttribute('cx', String(ax));
    if (deltaBar) {
      deltaBar.setAttribute('x1', String(ax));
      deltaBar.setAttribute('x2', String(tx));
    }

    var accentPrimary = readCssVar('--lime', '#c8ff2e');
    var accentSecondary = readCssVar('--cyan', '#38bdf8');
    var onPrimary = readCssVar('--on-lime', '#070a10');
    var accentSuccess = readCssVar('--success', '#4ade80');
    var onSuccess = document.documentElement.getAttribute('data-theme') === 'light' ? '#ffffff' : '#070a10';

    var isDialed = Math.abs(deltaIn) < 0.5;
    if (isDialed) {
      syncBadge.textContent = 'DIALED IN ✓';
      syncBadge.style.background = accentSuccess;
      syncBadge.style.color = onSuccess;
      if (deltaBar) deltaBar.setAttribute('stroke', accentSuccess);
      syncExplanation.textContent =
        'Your takeoff lands cleanly inside your optimal zone on this pole. Hold your current start mark.';
      return;
    }

    var amountText = unitMode === 'met' ? Math.abs(deltaCm) + ' cm' : formatHalfInch(Math.abs(deltaIn)) + '"';
    if (deltaIn > 0) {
      syncBadge.textContent = 'MOVE START BACK +' + amountText;
      syncBadge.style.background = accentPrimary;
      syncBadge.style.color = onPrimary;
      if (deltaBar) deltaBar.setAttribute('stroke', accentPrimary);
      syncExplanation.innerHTML =
        'Taking off <strong style="color:var(--lime)">' +
        amountText +
        ' under</strong> target. Slide your runway start mark back so your plant hits your optimal takeoff zone.';
    } else {
      syncBadge.textContent = 'MOVE START FORWARD -' + amountText;
      syncBadge.style.background = accentSecondary;
      syncBadge.style.color = document.documentElement.getAttribute('data-theme') === 'light' ? '#ffffff' : '#070a10';
      if (deltaBar) deltaBar.setAttribute('stroke', accentSecondary);
      syncExplanation.innerHTML =
        'Taking off <strong style="color:var(--cyan)">' +
        amountText +
        ' out</strong> past target. Move your runway start mark forward to close the gap.';
    }
  }

  function applyTheme(themeKey, persist) {
    var key = themeColors[themeKey] ? themeKey : 'default';
    if (key === 'default') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', key);
    }
    if (metaTheme) metaTheme.setAttribute('content', themeColors[key]);
    themeButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-site-theme') === key));
    });
    if (persist) {
      try {
        window.localStorage.setItem('va_site_theme', key);
      } catch (e) {
        /* ignore storage failures */
      }
    }
    updateSyncLab();
  }

  themeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyTheme(btn.getAttribute('data-site-theme'), true);
    });
  });

  var initialTheme = 'default';
  try {
    var storedTheme = window.localStorage.getItem('va_site_theme');
    if (storedTheme && themeColors[storedTheme]) initialTheme = storedTheme;
  } catch (e) {
    /* ignore storage failures */
  }

  unitButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      unitMode = btn.getAttribute('data-lab-unit') === 'met' ? 'met' : 'imp';
      unitButtons.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      updateTicks();
      updateSyncLab();
    });
  });

  avgSlider.addEventListener('input', updateSyncLab);
  targetSlider.addEventListener('input', updateSyncLab);
  updateTicks();
  applyTheme(initialTheme, false);
})();
