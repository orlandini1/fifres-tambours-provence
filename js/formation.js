(() => {
    const page = document.querySelector('.formation');
    const nav = page.querySelector('.chapitres');
    const links = [...nav.querySelectorAll('a')];
    const chapters = links.map(link => document.querySelector(link.hash));
    const film = page.querySelector('video');

    function progress() {
        const line = nav.getBoundingClientRect().bottom + 24;
        let current = 0;
        chapters.forEach((chapter, i) => {
            if (chapter.getBoundingClientRect().top <= line) current = i;
        });
        links.forEach((link, i) => {
            if (i === current) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }
    window.addEventListener('scroll', progress, { passive: true });
    window.addEventListener('resize', progress);
    window.addEventListener('pageshow', progress);
    progress();

    // Au repos, remplacer le lecteur par son affiche pour éviter deux boutons
    // de lecture. Respecter une interaction commencée avant le chargement du script.
    const play = page.querySelector('.lancer');
    if (film.paused && film.readyState === 0 && document.activeElement !== film) {
        play.style.backgroundImage = `url("${film.poster}")`;
        film.hidden = true;
        play.hidden = false;
    }
    play.addEventListener('click', () => {
        play.hidden = true;
        film.hidden = false;
        film.focus({ preventScroll: true });
        film.play().catch(() => { /* Les commandes natives permettent de réessayer. */ });
    });
    window.addEventListener('pagehide', () => film.pause());
    film.addEventListener('play', () => {
        play.hidden = true;
        film.hidden = false;
        for (const audio of document.querySelectorAll('audio')) audio.pause();
    });

    // Sans plages HTTP, le curseur natif peut rester bloqué même en lecture.
    // Ne charger une copie locale qu'après démarrage et si le saut est impossible.
    film.addEventListener('playing', async () => {
        if (film.seekable.length && film.seekable.end(0) >= film.duration - .05) return;

        const source = film.currentSrc;
        try {
            const response = await fetch(source);
            if (response.status !== 200) return;
            const data = await response.blob();
            if (film.currentSrc !== source || film.ended) return;

            // Conserver les choix faits pendant le transfert, y compris une pause.
            const position = film.currentTime;
            const resume = !film.paused;
            film.src = URL.createObjectURL(data);
            film.currentTime = position;
            if (resume) await film.play();
        } catch {
            // Le flux initial ou les commandes natives restent utilisables.
        }
    }, { once: true });

    const filters = page.querySelector('.filtres');
    const groups = [...page.querySelectorAll('.pupitre')];
    for (const group of [null, ...groups]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = group ? group.dataset.filtre || group.querySelector('h3').textContent : 'Tous';
        button.setAttribute('aria-pressed', String(!group));
        button.addEventListener('click', () => {
            for (const item of filters.children) item.setAttribute('aria-pressed', String(item === button));
            for (const section of groups) section.hidden = !!group && group !== section;
            progress();
        });
        filters.append(button);
    }
    filters.hidden = false;

    const album = document.querySelector('.album');
    if (!album.showModal) return;
    const frame = album.querySelector('.scene');
    const label = album.querySelector('.legende');
    const count = album.querySelector('.compteur');
    const zoom = album.querySelector('.agrandir');
    const before = album.querySelector('.avant');
    const after = album.querySelector('.apres');
    const close = album.querySelector('.fermer');
    let opener;
    let series;
    let index;

    function setZoom(active) {
        frame.classList.toggle('detail', active);
        zoom.setAttribute('aria-pressed', String(active));
        frame.scrollTo(0, 0);
    }
    function checkSize() {
        const image = frame.firstElementChild;
        if (!image || !album.open) return;
        zoom.hidden = image.naturalWidth <= frame.clientWidth && image.naturalHeight <= frame.clientHeight;
        if (zoom.hidden) {
            if (document.activeElement === zoom) close.focus();
            setZoom(false);
        }
    }
    function show(i) {
        index = (i + series.length) % series.length;
        const link = series[index];
        const image = link.querySelector('img').cloneNode();
        image.removeAttribute('width');
        image.removeAttribute('height');
        image.loading = 'eager';
        image.addEventListener('load', checkSize);
        image.src = link.href;
        setZoom(false);
        frame.replaceChildren(image);
        const caption = link.closest('figure').querySelector('figcaption');
        label.replaceChildren();
        if (caption) label.append(...caption.cloneNode(true).childNodes);
        else label.textContent = image.alt;
        label.scrollTop = 0;
        count.textContent = series.length > 1 ? (index + 1) + ' / ' + series.length : '';
        before.hidden = after.hidden = series.length === 1;
    }

    // Les liens directs sont le repli sans JS. Chaque séquence ou pupitre a ses propres limites.
    for (const link of page.querySelectorAll('.photo')) {
        link.setAttribute('aria-haspopup', 'dialog');
        link.addEventListener('click', event => {
            if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            film.pause();
            opener = link;
            const group = link.closest('[data-serie]');
            series = group ? [...group.querySelectorAll('.photo')] : [link];
            show(series.indexOf(link));
            album.showModal();
            checkSize();
        });
    }
    function toggleZoom() {
        if (!zoom.hidden) setZoom(!frame.classList.contains('detail'));
    }
    window.addEventListener('resize', checkSize);
    before.addEventListener('click', () => show(index - 1));
    after.addEventListener('click', () => show(index + 1));
    zoom.addEventListener('click', toggleZoom);
    close.addEventListener('click', () => album.close());
    album.addEventListener('click', event => {
        if (event.target === album || event.target === frame) album.close();
        else if (event.target.tagName === 'IMG') toggleZoom();
    });
    album.addEventListener('close', () => opener.focus({ preventScroll: true }));
    album.addEventListener('keydown', event => {
        if (event.altKey || event.metaKey || event.ctrlKey || series.length === 1 ||
            frame.classList.contains('detail')) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            show(index + (event.key === 'ArrowRight' ? 1 : -1));
        }
    });
    let start;
    frame.addEventListener('touchstart', event => {
        start = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    frame.addEventListener('touchend', event => {
        if (!start || series.length === 1 || frame.classList.contains('detail')) return;
        const end = event.changedTouches[0];
        const dx = end.clientX - start.clientX;
        if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(end.clientY - start.clientY)) {
            show(index + (dx < 0 ? 1 : -1));
        }
    }, { passive: true });
})();
