// Points each download button at the file for the visitor's system.
// Without this script the buttons offer the Windows installer, and the
// arrow beside them lists every file.
(function () {
	var ua = navigator.userAgent;
	var uad = navigator.userAgentData;
	var platform = (uad && uad.platform) || navigator.platform || '';

	function detect() {
		if ((uad && uad.mobile) || /Android|iPhone|iPad|iPod/i.test(ua)) return null;
		if (/Win/i.test(platform) || /Windows/.test(ua)) return 'windows';
		// iPads ask for the desktop site as a Mac with a touch screen.
		if (/Mac/i.test(platform) || /Mac OS X/.test(ua)) return navigator.maxTouchPoints > 1 ? null : 'macos';
		if (/CrOS/.test(ua)) return null;
		if (/Linux|X11/i.test(platform + ' ' + ua)) return 'linux';
		return null;
	}

	var os = detect();
	var buttons = document.querySelectorAll('[data-download]');

	buttons.forEach(function (el) {
		var main = el.querySelector('[data-main]');
		var label = el.querySelector('[data-label]');
		var meta = el.querySelector('[data-meta]');
		var details = el.querySelector('details');
		var file = os && el.querySelector('[data-os="' + os + '"]');
		if (file) {
			main.href = file.href;
			label.textContent = el.dataset.prefix + ' for ' + file.dataset.system;
			meta.textContent = file.dataset.fileMeta;
		} else if (!os) {
			// A phone, tablet or an unknown system: OpenLog doesn't run
			// there, so the button only opens the list.
			label.textContent = el.dataset.prefix;
			meta.textContent = 'for Windows, macOS and Linux';
			main.addEventListener('click', function (e) {
				e.preventDefault();
				details.open = !details.open;
			});
		}
	});

	// One menu open at a time; a click elsewhere or Esc closes it.
	function closeAll(except) {
		document.querySelectorAll('[data-download] details[open]').forEach(function (d) {
			if (d !== except) d.open = false;
		});
	}
	document.addEventListener('click', function (e) {
		var inside = e.target.closest && e.target.closest('[data-download]');
		closeAll(inside && inside.querySelector('details'));
	});
	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape') closeAll(null);
	});
})();
