(() => {
	if (!document.body || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

	const canvas = document.createElement("canvas");
	canvas.id = "background-particles";
	canvas.setAttribute("aria-hidden", "true");
	document.body.prepend(canvas);

	const context = canvas.getContext("2d");
	if (!context) {
		canvas.remove();
		return;
	}

	const root = document.documentElement;
	const darkPreference = window.matchMedia("(prefers-color-scheme: dark)");
	let accent = "";
	let width = 0;
	let height = 0;
	let ratio = 1;
	let particles = [];

	function updateAccent() {
		accent = getComputedStyle(root).getPropertyValue("--accent-color").trim() || "#5383c3";
	}

	function resize() {
		ratio = Math.min(window.devicePixelRatio || 1, 1.5);
		width = window.innerWidth;
		height = window.innerHeight;
		canvas.width = Math.round(width * ratio);
		canvas.height = Math.round(height * ratio);
		context.setTransform(ratio, 0, 0, ratio, 0, 0);

		const count = Math.max(18, Math.min(42, Math.round((width * height) / 42000)));
		particles = Array.from({ length: count }, () => ({
			x: Math.random() * width,
			y: Math.random() * height,
			radius: 0.8 + Math.random() * 1.2,
			vx: (Math.random() - 0.5) * 0.16,
			vy: (Math.random() - 0.5) * 0.16
		}));
	}

	function draw() {
		context.clearRect(0, 0, width, height);
		context.fillStyle = accent;
		context.strokeStyle = accent;

		for (let i = 0; i < particles.length; i++) {
			const particle = particles[i];
			particle.x += particle.vx;
			particle.y += particle.vy;
			if (particle.x < -4) particle.x = width + 4;
			if (particle.x > width + 4) particle.x = -4;
			if (particle.y < -4) particle.y = height + 4;
			if (particle.y > height + 4) particle.y = -4;

			context.globalAlpha = 0.32;
			context.beginPath();
			context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
			context.fill();

			for (let j = i + 1; j < particles.length; j++) {
				const other = particles[j];
				const dx = particle.x - other.x;
				const dy = particle.y - other.y;
				const distance = Math.hypot(dx, dy);
				if (distance > 135) continue;

				context.globalAlpha = (1 - distance / 135) * 0.1;
				context.beginPath();
				context.moveTo(particle.x, particle.y);
				context.lineTo(other.x, other.y);
				context.stroke();
			}
		}

		context.globalAlpha = 1;
		window.requestAnimationFrame(draw);
	}

	updateAccent();
	resize();
	window.addEventListener("resize", resize, { passive: true });
	new MutationObserver(updateAccent).observe(root, {
		attributes: true,
		attributeFilter: ["data-theme"]
	});
	darkPreference.addEventListener("change", updateAccent);
	window.requestAnimationFrame(draw);
})();
