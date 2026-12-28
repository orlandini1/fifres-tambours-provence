(() => {
    const hero = document.querySelector('.hero');
    const film = hero.querySelector('.hero-film');
    const toggle = hero.querySelector('.film-toggle');
    const desktop = matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

    function showPhoto() {
        hero.classList.remove('cinematic', 'with-film');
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
        if (!desktop.matches || navigator.connection?.saveData) {
            showPhoto();
            return;
        }
        // Aucune requête vidéo avant d'avoir vérifié les préférences et le type d'écran.
        hero.classList.add('cinematic');
        film.muted = true;
        film.src = film.dataset.src;
        play();
    }

    film.addEventListener('playing', () => {
        if (!desktop.matches || film.paused) return;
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
    desktop.addEventListener('change', matchScreen);
    matchScreen();
})();
