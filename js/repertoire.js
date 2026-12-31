(() => {
    const page = document.querySelector('.repertoire');
    const bar = page.querySelector('.sommaire');
    const links = [...bar.querySelectorAll('a')];
    const sections = links.map(link => document.querySelector(link.hash));
    const filter = bar.querySelector('input');
    const rows = [...page.querySelectorAll('.programme > ol > li')];

    // Garder le lien direct si les dialogues natifs ne sont pas disponibles.
    const portrait = page.querySelector('.portrait > a');
    const viewer = document.querySelector('.portrait-viewer');
    if (typeof viewer?.showModal === 'function') {
        portrait.setAttribute('aria-haspopup', 'dialog');
        viewer.append(portrait.querySelector('img').cloneNode());
        portrait.addEventListener('click', event => {
            if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            viewer.showModal();
        });
        viewer.addEventListener('click', event => {
            if (event.target === viewer) viewer.close();
        });
        viewer.addEventListener('close', () => portrait.focus({ preventScroll: true }));
    }

    // Le contenu reste lisible dans chaque <details> sans script ni dialogue natif.
    const book = page.querySelector('.livret');
    if (typeof book.showModal === 'function') {
        const sheet = book.querySelector('.feuillet');
        const reading = sheet.querySelector('.lecture');
        const heading = sheet.querySelector('h2');
        const close = sheet.querySelector('.fermer');
        const enlargement = book.querySelector('.agrandissement');
        const paper = enlargement.querySelector('.document');
        const zoom = enlargement.querySelector('.zoom');
        const back = enlargement.querySelector('.fermer');
        let opener;
        let illustration;

        for (const row of rows) {
            const details = row.querySelector('details');
            const notice = details.querySelector('.notice-air');
            const title = details.querySelector('.titre-air');
            const category = row.closest('section').querySelector('h2').lastChild.textContent;
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'ouvrir-notice';
            button.append(title);
            button.setAttribute('aria-haspopup', 'dialog');
            button.setAttribute('aria-label', 'Ouvrir la notice — ' + title.textContent + ' · ' + category);
            details.replaceWith(button);
            button.addEventListener('click', () => {
                opener = button;
                sheet.querySelector('.entete-notice span').textContent = category + ' · ' + row.id.split('-')[1];
                heading.textContent = title.textContent;
                reading.querySelector('.contenu-notice').replaceChildren(notice);
                // Garder les mêmes commandes fixes dans la zone interactive de la modale.
                // L’objet Audio reste indépendant du DOM.
                book.append(player);
                book.showModal();
                reading.scrollTop = 0;
            });
        }

        function showText() {
            enlargement.hidden = true;
            sheet.inert = false;
            book.setAttribute('aria-labelledby', heading.id);
            zoom.setAttribute('aria-pressed', 'false');
            paper.replaceChildren();
            illustration.focus({ preventScroll: true });
        }
        reading.addEventListener('click', event => {
            const link = event.target.closest('.planche');
            if (!link || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            illustration = link;
            const image = link.querySelector('img').cloneNode();
            zoom.hidden = image.classList.contains('taille-originale');
            image.loading = 'eager';
            image.id = 'document-agrandi';
            paper.replaceChildren(image);
            book.setAttribute('aria-labelledby', image.id);
            sheet.inert = true;
            enlargement.hidden = false;
            back.focus({ preventScroll: true });
        });
        function toggleZoom() {
            if (zoom.hidden) return;
            const active = zoom.getAttribute('aria-pressed') === 'true';
            zoom.setAttribute('aria-pressed', String(!active));
            paper.scrollTo(0, 0);
        }
        zoom.addEventListener('click', toggleZoom);
        paper.addEventListener('click', event => {
            if (event.target === paper) showText();
            else toggleZoom();
        });
        back.addEventListener('click', showText);
        close.addEventListener('click', () => book.close());
        book.addEventListener('click', event => {
            if (event.target === book) book.close();
        });
        book.addEventListener('cancel', event => {
            if (!enlargement.hidden) {
                event.preventDefault();
                showText();
            }
        });
        book.addEventListener('close', () => {
            if (book.open) return;
            page.append(player);
            opener.focus({ preventScroll: true });
        });
    }

    function markSection() {
        const line = bar.getBoundingClientRect().bottom + 24;
        const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
        let current = -1;
        sections.forEach((section, i) => {
            if (section.getBoundingClientRect().top <= line || atEnd) current = i;
        });
        links.forEach((link, i) => {
            if (i === current) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }
    window.addEventListener('scroll', markSection, { passive: true });
    window.addEventListener('resize', markSection);
    page.addEventListener('toggle', event => {
        const panel = event.target;
        if (panel.matches('details[open]')) {
            panel.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        }
        markSection();
    }, true);

    function clock(seconds) {
        const value = Math.max(0, Math.floor(seconds));
        return Math.floor(value / 60) + ':' + String(value % 60).padStart(2, '0');
    }

    // Sans script chaque MP3 réel dispose de sa commande native, sans préchargement.
    const tracks = [...page.querySelectorAll('audio[src]')].map((source, index) => {
        const row = source.closest('li');
        const title = row.querySelector('.titre-air').textContent;
        const category = row.closest('section').querySelector('h2').lastChild.textContent;
        const duration = document.createElement('span');
        duration.className = 'duree';
        duration.textContent = clock(Number(source.dataset.seconds));
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'depart';
        button.addEventListener('click', () => select(index));
        row.classList.add('enregistre');
        source.replaceWith(duration, button);
        return { row, title, category, url: source.src, button, duration: duration.textContent };
    });

    function applyFilter() {
        const onlyAudio = filter.checked;
        for (const row of rows) row.hidden = onlyAudio && !row.classList.contains('enregistre');
        for (const section of sections) {
            const count = section.querySelectorAll('.programme > ol > li:not([hidden])').length;
            section.querySelector('.quantite').textContent = count
                ? count + (count === 1 ? ' morceau' : ' morceaux')
                : 'Aucun enregistrement disponible';
        }
        bar.querySelector('#total').textContent = (onlyAudio ? tracks.length : rows.length) + ' titres';
        markSection();
    }
    filter.closest('.filtre').hidden = false;
    filter.addEventListener('change', applyFilter);
    window.addEventListener('pageshow', applyFilter);
    applyFilter();
    if (!tracks.length) return;

    const player = page.querySelector('template').content.firstElementChild.cloneNode(true);
    player.hidden = true;
    player.id = 'lecteur';
    page.append(player);
    const skip = document.createElement('a');
    skip.className = 'raccourci';
    skip.href = '#lecteur';
    skip.textContent = 'Aller au lecteur';
    skip.addEventListener('click', event => {
        event.preventDefault();
        toggle.focus();
    });
    const audio = new Audio();
    audio.preload = 'none';
    const toggle = player.querySelector('.bascule');
    const range = player.querySelector('input');
    const error = player.querySelector('.erreur');
    let active = -1;

    function reserveSpace() {
        document.documentElement.style.setProperty('--lecteur', player.offsetHeight + 'px');
        const focus = document.activeElement;
        if (!player.hidden && focus?.closest('.programme') &&
            focus.getBoundingClientRect().bottom > player.getBoundingClientRect().top) {
            focus.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        }
    }
    new ResizeObserver(reserveSpace).observe(player);

    function syncButtons() {
        const playing = !audio.paused && !audio.ended && !audio.error;
        toggle.classList.toggle('en-lecture', playing);
        toggle.setAttribute('aria-label', playing ? 'Mettre en pause' : 'Lire');
        tracks.forEach(({ row, button, title, category }, i) => {
            const pause = playing && active === i;
            row.classList.toggle('actif', active === i);
            button.classList.toggle('en-lecture', pause);
            button.setAttribute('aria-label', (pause ? 'Mettre en pause' : 'Lire') + ' — ' + title + ' · ' + category);
        });
    }
    function progress() {
        const now = clock(audio.currentTime);
        range.value = Math.floor(audio.currentTime);
        range.setAttribute('aria-valuetext', now + ' sur ' + range.nextElementSibling.textContent);
        range.previousElementSibling.textContent = now;
    }
    function unavailable() {
        if (active < 0) return;
        error.textContent = 'Lecture impossible. Réessayez ou choisissez un autre morceau.';
        range.disabled = true;
        syncButtons();
    }
    function select(index) {
        if (index === active && !audio.paused && !audio.error) {
            audio.pause();
            return;
        }
        const track = tracks[index];
        error.textContent = '';
        if (index !== active || audio.error) {
            active = index;
            track.button.after(skip);
            audio.src = track.url;
            player.querySelector('.selection span').textContent = track.category;
            player.querySelector('.selection strong').textContent = track.title;
            range.nextElementSibling.textContent = track.duration;
            range.disabled = true;
            progress();
        }
        player.hidden = false;
        audio.play().catch(reason => {
            if (active === index && reason.name !== 'AbortError') unavailable();
        });
        reserveSpace();
        syncButtons();
    }
    audio.addEventListener('loadedmetadata', () => {
        range.max = Math.floor(audio.duration);
        progress();
    });
    audio.addEventListener('playing', () => {
        range.disabled = false;
        syncButtons();
    });
    audio.addEventListener('timeupdate', progress);
    audio.addEventListener('error', unavailable);
    for (const event of ['pause', 'ended', 'play']) audio.addEventListener(event, syncButtons);
    range.addEventListener('input', () => {
        audio.currentTime = Number(range.value);
        progress();
    });
    toggle.addEventListener('click', () => select(active));
    player.querySelector('.precedent').addEventListener('click', () => select((active + tracks.length - 1) % tracks.length));
    player.querySelector('.suivant').addEventListener('click', () => select((active + 1) % tracks.length));
    player.querySelector('.fermer').addEventListener('click', () => {
        const origin = tracks[active].button;
        active = -1;
        skip.remove();
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
        player.hidden = true;
        reserveSpace();
        syncButtons();
        if (book.open) {
            book.querySelector('.fermer:not([inert] *, [hidden] *)').focus({ preventScroll: true });
            return;
        }
        origin.focus({ preventScroll: true });
        origin.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    });
    syncButtons();
})();
