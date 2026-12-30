// Follows the reader through the docs: the contents panel marks the
// heading being read and the section it is in, and scrolls itself to
// keep that heading in view. Without this script the panel is a plain
// list of links.
(function () {
	var toc = document.querySelector('[data-toc]');
	if (!toc) return;
	var links = {};
	toc.querySelectorAll('a[href^="#"]').forEach(function (a) {
		links[decodeURIComponent(a.getAttribute('href').slice(1))] = a;
	});
	var headings = Array.prototype.filter.call(document.querySelectorAll('article [id]'), function (h) {
		return links[h.id];
	});
	if (!headings.length) return;
	var current = null;

	function update() {
		// The heading being read is the last one scrolled past the top
		// fifth of the window; at the very bottom, the last one.
		var line = Math.min(160, window.innerHeight / 5);
		var active = headings[0];
		for (var i = 0; i < headings.length; i++) {
			if (headings[i].getBoundingClientRect().top - line > 0) break;
			active = headings[i];
		}
		if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
			active = headings[headings.length - 1];
		}
		if (active === current) return;
		current = active;

		toc.querySelectorAll('.current, .in-section').forEach(function (a) {
			a.classList.remove('current', 'in-section');
			a.removeAttribute('aria-current');
		});
		var link = links[active.id];
		link.classList.add('current');
		link.setAttribute('aria-current', 'location');
		var section = link.closest('[data-toc-section]');
		if (section) section.firstElementChild.classList.add('in-section');

		// Keep the link in view when the panel scrolls on its own.
		if (toc.scrollHeight > toc.clientHeight) {
			var t = toc.getBoundingClientRect();
			var l = link.getBoundingClientRect();
			if (l.top < t.top + 24 || l.bottom > t.bottom - 24) {
				toc.scrollTop += l.top - t.top - t.height / 3;
			}
		}
	}

	var waiting = false;
	window.addEventListener(
		'scroll',
		function () {
			if (waiting) return;
			waiting = true;
			requestAnimationFrame(function () {
				waiting = false;
				update();
			});
		},
		{ passive: true }
	);
	window.addEventListener('resize', update);
	update();
})();
