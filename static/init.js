(function () {
	function readStorage(storageName, key) {
		try {
			return window[storageName].getItem(key);
		} catch {
			return null;
		}
	}

	// Theme: saved explicit choice wins; otherwise follow the system before first paint.
	var theme = readStorage('localStorage', 'bp-theme');
	if (theme !== 'light' && theme !== 'dark') {
		theme =
			window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
				? 'dark'
				: 'light';
	}
	document.documentElement.setAttribute('data-theme', theme);
	document.documentElement.style.colorScheme = theme;

	// Daily palette follows the visitor's local weekday (Sunday = 0 … Saturday = 6).
	var dayPalettes = ['dreamscape', 'glacier', 'ember', 'verdant', 'nebula', 'afterglow', 'solar'];
	var palette = dayPalettes[new Date().getDay()] || 'afterglow';
	document.documentElement.setAttribute('data-palette', palette);

	// Intro loader gate. The attribute is removed by IntroLoader when the
	// curtain lifts; a failsafe clears it if hydration never completes.
	var root = document.documentElement;
	var reduceMotion =
		window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (!reduceMotion) {
		root.setAttribute('data-intro', 'pending');
		window.setTimeout(function () {
			if (root.hasAttribute('data-intro')) root.removeAttribute('data-intro');
		}, 4600);
	}
})();
