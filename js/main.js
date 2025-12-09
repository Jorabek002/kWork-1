document.addEventListener('DOMContentLoaded', function () {
	new Splide('.splide', {
		type: 'loop',
		perPage: 2,
		perMove: 1,
		autoplay: false,
		interval: 3500,
		pauseOnHover: false,
		breakpoints: {
			1024: {
				perPage: 2,
			},
			640: {
				perPage: 1,
			},
		},
	}).mount();
});

function loadMoreTestimonials() {
	const button = document.querySelector('.show-more-btn');
	const originalText = button.innerHTML;

	button.innerHTML = 'Yuklanmoqda...';
	button.disabled = true;

	setTimeout(() => {
		alert("Ko'proq fikrlar yuklanmoqda...");
		button.innerHTML = originalText;
		button.disabled = false;
	}, 1500);
}

const observerOptions = {
	threshold: 0.1,
	rootMargin: '0px 0px -50px 0px',
};

const observer = new IntersectionObserver(entries => {
	entries.forEach(entry => {
		if (entry.isIntersecting) {
			entry.target.classList.add('animate-in');
		}
	});
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
	const cards = document.querySelectorAll('.testimonial-card');
	cards.forEach(card => {
		observer.observe(card);
	});
});

document.addEventListener('DOMContentLoaded', function () {
	const phoneInput = document.getElementById('phone');

	phoneInput.value = '+998 ';
	phoneInput.classList.add('phone-input-default');

	phoneInput.addEventListener('focus', function (e) {
		if (this.value.length <= 5) {
			this.value = '+998 ';
		}
		setTimeout(() => {
			this.selectionStart = this.selectionEnd = this.value.length;
		}, 0);
	});

	phoneInput.addEventListener('input', function (e) {
		const cursorPosition = this.selectionStart;

		let value = this.value.replace(/[^\d+]/g, '');

		if (!value.startsWith('+998')) {
			value = '+998' + value.substring(value.startsWith('+') ? 1 : 0);
		}

		// Raqamni formatlash: +998 XX XXX XX XX
		let formattedValue = '';
		for (let i = 0; i < value.length; i++) {
			if (i === 0) formattedValue += value[i]; // +
			else if (i === 1) formattedValue += value[i]; // 9
			else if (i === 2) formattedValue += value[i]; // 9
			else if (i === 3) formattedValue += value[i]; // 8
			else if (i === 4) formattedValue += ' ' + value[i]; // bo'sh joy + XX
			else if (i === 6) formattedValue += ' ' + value[i]; // bo'sh joy + XXX
			else if (i === 9) formattedValue += ' ' + value[i]; // bo'sh joy + XX
			else if (i === 11) formattedValue += ' ' + value[i]; // bo'sh joy + XX
			else formattedValue += value[i];
		}

		this.value = formattedValue;

		if (formattedValue.length > 5) {
			this.classList.remove('phone-input-default');
			this.classList.add('phone-input-filled');
		} else {
			this.classList.remove('phone-input-filled');
			this.classList.add('phone-input-default');
		}

		const addedSpaces = formattedValue.substring(0, cursorPosition).split(' ').length - 1;
		const originalSpaces = value.substring(0, cursorPosition).split(' ').length - 1;
		const spaceDiff = addedSpaces - originalSpaces;

		this.selectionStart = this.selectionEnd = Math.min(cursorPosition + spaceDiff, formattedValue.length);
	});

	phoneInput.addEventListener('keydown', function (e) {
		if (e.key === 'Backspace') {
			const cursorPosition = this.selectionStart;

			if (cursorPosition <= 5) {
				e.preventDefault();
				this.selectionStart = this.selectionEnd = 5;
			} else if (this.value.charAt(cursorPosition - 1) === ' ') {
				e.preventDefault();
				const newValue = this.value.substring(0, cursorPosition - 2) + this.value.substring(cursorPosition);
				this.value = newValue;
				this.selectionStart = this.selectionEnd = cursorPosition - 2;

				if (newValue.length <= 5) {
					this.classList.remove('phone-input-filled');
					this.classList.add('phone-input-default');
				}
			}
		}
	});

	const form = document.querySelector('form');
	form.addEventListener('submit', function (e) {
		if (phoneInput.value.length < 17) {
			e.preventDefault();
			alert("Iltimos, to'liq telefon raqamni kiriting");
			phoneInput.focus();
		}
	});
});
