(() => {
    const hero = document.querySelector('.hero');
    const film = hero.querySelector('.hero-film');
    const toggle = hero.querySelector('.film-toggle');
    const desktop = matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine)');
    const phone = matchMedia('(pointer: coarse) and (max-width: 760px), (pointer: coarse) and (max-height: 500px) and (max-width: 1024px)');
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');

    function showPhoto() {
        hero.classList.remove('cinematic', 'mobile-film', 'with-film');
        toggle.hidden = true;
        if (film.hasAttribute('src')) {
            film.pause();
            film.removeAttribute('src');
            film.load();
        }
    }

    function updateControl() {
        const label = film.paused ? 'Reprendre la vidéo' : 'Mettre la vidéo en pause';
        toggle.setAttribute('aria-label', label);
        toggle.title = label;
        toggle.classList.toggle('paused', film.paused);
    }

    function play() {
        film.play().catch(error => {
            // Le retrait de la source ou une pause peuvent interrompre une lecture en attente.
            if (error.name !== 'AbortError') showPhoto();
        });
    }

    function matchScreen() {
        if (!motion.matches || navigator.connection?.saveData || (!desktop.matches && !phone.matches)) {
            showPhoto();
            return;
        }
        // Une seule source par écran. Une rotation du téléphone conserve la lecture en cours.
        const source = phone.matches ? film.dataset.mobileSrc : film.dataset.src;
        if (film.getAttribute('src') === source) return;
        hero.classList.add('cinematic');
        hero.classList.toggle('mobile-film', phone.matches);
        film.muted = true;
        film.src = source;
        play();
    }

    film.addEventListener('playing', () => {
        if (!film.hasAttribute('src') || film.paused) return;
        hero.classList.add('with-film');
        updateControl();
        toggle.hidden = false;
    });
    film.addEventListener('pause', updateControl);
    film.addEventListener('error', showPhoto);
    toggle.addEventListener('click', () => {
        if (film.paused) play();
        else film.pause();
    });
    for (const query of [desktop, phone, motion]) {
        query.addEventListener('change', matchScreen);
    }
    matchScreen();
})();
