/*
	HIXZ image loader
	- Shows a soft shimmer placeholder while photos load, then fades them in.
	- Photos that are already in the browser cache show instantly (no shimmer).
	- Starts downloading the hidden "View more trails" photos early, as soon as
	  the button comes near the screen, so they are usually ready on click.
	- Shows a small spinner in the gallery lightbox while a full-size photo loads.

	To add the effect to another photo, give the <img> the attribute data-loader.
*/
(function () {
	var TARGETS = [
		'.spotlight .image img',      // trail cards (homepage + VIP page)
		'.about-block .photo img',    // About Me blocks
		'.gallery-item img',          // gallery grid
		'.hike-card-image',           // booking page hike cards
		'img[data-loader]'            // anything else you opt in
	].join(',');

	// ---------- Styles (kept here so each page needs only one script tag) ----------
	var css = '' +
		'.hx-loading{position:relative;background-color:#223026 !important;}' +
		'.hx-loading::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;' +
			'border-radius:var(--hx-r,0);' +
			'background:linear-gradient(100deg,rgba(255,255,255,0) 20%,rgba(94,166,110,0.16) 50%,rgba(255,255,255,0) 80%);' +
			'background-size:200% 100%;animation:hx-shimmer 1.4s ease-in-out infinite;}' +
		'.hx-img{opacity:0;}' +
		'.hx-img.hx-in{opacity:1;transition:opacity .6s ease;}' +
		'@keyframes hx-shimmer{0%{background-position:150% 0}100%{background-position:-50% 0}}' +
		/* About banner */
		'.hx-bg-cover{position:absolute;inset:0;z-index:0;background:#223026;transition:opacity .7s ease;overflow:hidden;}' +
		'.hx-bg-cover::after{content:"";position:absolute;inset:0;' +
			'background:linear-gradient(100deg,rgba(255,255,255,0) 20%,rgba(94,166,110,0.14) 50%,rgba(255,255,255,0) 80%);' +
			'background-size:200% 100%;animation:hx-shimmer 1.4s ease-in-out infinite;}' +
		'.hx-bg-host{position:relative;}' +
		'.hx-bg-host > *:not(.hx-bg-cover){position:relative;z-index:1;}' +
		/* Lightbox spinner */
		'.lightbox.hx-busy::before{content:"";position:fixed;top:50%;left:50%;width:34px;height:34px;margin:-17px 0 0 -17px;' +
			'border:2px solid rgba(255,255,255,0.2);border-top-color:#5ea66e;border-radius:50%;animation:hx-spin .8s linear infinite;}' +
		'.lightbox.hx-busy .lightbox-caption{opacity:0;}' +
		'@keyframes hx-spin{to{transform:rotate(360deg)}}' +
		'@media (prefers-reduced-motion: reduce){.hx-loading::after,.hx-bg-cover::after{animation:none}.hx-img.hx-in{transition:none}}';
	var style = document.createElement('style');
	style.textContent = css;
	document.head.appendChild(style);

	function hasRealSrc(img) {
		var s = img.getAttribute('src');
		return !!s && s !== '#';
	}

	function done(img) {
		var wrap = img.parentElement;
		if (wrap) wrap.classList.remove('hx-loading');
		img.classList.add('hx-in');
	}

	function start(img) {
		if (!hasRealSrc(img)) return;
		if (img.complete && img.naturalWidth > 0) { done(img); return; }
		var wrap = img.parentElement;
		if (wrap) {
			wrap.style.setProperty('--hx-r', getComputedStyle(img).borderRadius);
			wrap.classList.add('hx-loading');
		}
		img.classList.remove('hx-in');
	}

	function watch(img) {
		if (img.__hx) return;
		img.__hx = true;
		img.classList.add('hx-img');
		img.addEventListener('load', function () { done(img); });
		img.addEventListener('error', function () {
			// Let an onerror fallback (like the Ayo card) swap the src first.
			setTimeout(function () { if (!img.complete || !img.naturalWidth) { var w = img.parentElement; if (w) w.classList.remove('hx-loading'); img.classList.add('hx-in'); } }, 50);
		});
		new MutationObserver(function () { start(img); }).observe(img, { attributes: true, attributeFilter: ['src'] });
		start(img);
	}

	function init() {
		document.querySelectorAll(TARGETS).forEach(watch);

		// About page banner: the photo is a CSS background, so cover it until it has loaded.
		var banner = document.querySelector('#main > header[style*="background-image"]');
		if (banner) {
			var m = banner.getAttribute('style').match(/url\(['"]?([^'")]+)['"]?\)/);
			if (m) {
				var probe = new Image();
				var cover = document.createElement('div');
				cover.className = 'hx-bg-cover';
				var reveal = function () {
					cover.style.opacity = '0';
					setTimeout(function () { if (cover.parentNode) cover.parentNode.removeChild(cover); }, 800);
				};
				probe.onload = reveal; probe.onerror = reveal;
				probe.src = m[1];
				if (!(probe.complete && probe.naturalWidth)) {
					banner.classList.add('hx-bg-host');
					banner.insertBefore(cover, banner.firstChild);
				}
			}
		}

		// Gallery lightbox: spinner while the full-size photo downloads.
		var box = document.getElementById('lightbox');
		var boxImg = document.getElementById('lightbox-img');
		if (box && boxImg) {
			var busyOff = function () { box.classList.remove('hx-busy'); boxImg.classList.add('hx-in'); };
			boxImg.classList.add('hx-img', 'hx-in');
			boxImg.addEventListener('load', busyOff);
			boxImg.addEventListener('error', busyOff);
			new MutationObserver(function () {
				if (!hasRealSrc(boxImg)) { busyOff(); return; }
				if (boxImg.complete && boxImg.naturalWidth) { busyOff(); return; }
				boxImg.classList.remove('hx-in');
				box.classList.add('hx-busy');
			}).observe(boxImg, { attributes: true, attributeFilter: ['src'] });
		}

		// "View more trails": start downloading the hidden photos before the click.
		var hidden = document.getElementById('all-trail-options');
		var btn = document.getElementById('see-more-btn');
		if (hidden && btn) {
			var preloaded = false;
			var preload = function () {
				if (preloaded) return;
				preloaded = true;
				hidden.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
					var p = new Image();
					p.src = img.currentSrc || img.src;
				});
			};
			if ('IntersectionObserver' in window) {
				new IntersectionObserver(function (entries, obs) {
					if (entries.some(function (e) { return e.isIntersecting; })) { preload(); obs.disconnect(); }
				}, { rootMargin: '600px 0px' }).observe(btn);
			}
			btn.addEventListener('pointerenter', preload);
			btn.addEventListener('touchstart', preload, { passive: true });
			btn.addEventListener('focus', preload);
		}
	}

	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
	else init();
})();
