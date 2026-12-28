(() => {
    const root = document.querySelector('.design-v2');
    if (!root) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const viewer = document.querySelector('.pat-viewer');
    const galleries = new Map();

    // Le calque sortant est décoratif. Une seule illustration reste interactive.
    function dissolve(previous, incoming) {
        if (!previous?.naturalWidth || reducedMotion.matches || !incoming.animate) return;
        const layer = previous.cloneNode(false);
        layer.classList.add('photo-outgoing');
        layer.setAttribute('aria-hidden', 'true');
        layer.alt = '';
        layer.loading = 'eager';
        incoming.after(layer);
        function startFade() {
            // Une deuxième commande peut avoir remplacé la photo pendant son chargement.
            if (!layer.isConnected) return;
            if (reducedMotion.matches || !incoming.naturalWidth) {
                layer.remove();
                return;
            }
            const timing = { duration: 280, easing: 'ease-in-out' };
            incoming.animate([{ opacity: 0 }, { opacity: 1 }], timing);
            const fade = layer.animate([{ opacity: 1 }, { opacity: 0 }], timing);
            fade.onfinish = fade.oncancel = () => layer.remove();
        }
        if (incoming.complete) {
            startFade();
        } else {
            // Une image différée peut ne pas avoir commencé à charger à cet instant.
            layer.classList.add('photo-pending');
            const ready = () => {
                incoming.removeEventListener('load', ready);
                incoming.removeEventListener('error', ready);
                layer.classList.remove('photo-pending');
                startFade();
            };
            incoming.addEventListener('load', ready);
            incoming.addEventListener('error', ready);
        }
    }

    // Les mêmes commandes servent dans la page et dans la visionneuse.
    function bindNavigation(container, surface, step) {
        container.querySelector('.gallery-prev').addEventListener('click', () => step(-1));
        container.querySelector('.gallery-next').addEventListener('click', () => step(1));
        container.addEventListener('keydown', event => {
            if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            step(event.key === 'ArrowRight' ? 1 : -1);
        });

        let start;
        surface.addEventListener('touchstart', event => {
            start = event.touches.length === 1 && !event.target.closest('button')
                ? event.touches[0] : null;
        }, { passive: true });
        surface.addEventListener('touchcancel', () => { start = null; });
        surface.addEventListener('touchend', event => {
            const origin = start;
            start = null;
            if (!origin || event.touches.length) return;
            const end = event.changedTouches[0];
            const dx = end.clientX - origin.clientX;
            const dy = end.clientY - origin.clientY;
            if (Math.abs(dx) < 40 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
            // Éviter qu'un glissement soit également interprété comme un clic.
            if (event.cancelable) event.preventDefault();
            step(dx < 0 ? 1 : -1);
        }, { passive: false });
    }

    root.querySelectorAll('[data-gallery]').forEach(gallery => {
        // Une série déjà interactive garde ses commandes et partage la visionneuse.
        if (gallery.carousel) {
            galleries.set(gallery, gallery.carousel);
            return;
        }
        const slides = Array.from(gallery.querySelectorAll(':scope > figure'));
        if (slides.length < 2) return;

        let index = 0;
        const controls = document.createElement('div');
        controls.className = 'gallery-controls';
        controls.innerHTML = '<button type="button" class="gallery-prev" aria-label="Illustration précédente">‹</button><span class="gallery-count" aria-live="polite"></span><button type="button" class="gallery-next" aria-label="Illustration suivante">›</button>';
        const count = controls.querySelector('.gallery-count');
        gallery.append(controls);
        gallery.classList.add('gallery-ready');
        gallery.setAttribute('role', 'group');

        function show(next, animate = true) {
            const previous = slides[index];
            const followImage = previous.contains(document.activeElement);
            index = (next + slides.length) % slides.length;
            gallery.querySelector('.photo-outgoing')?.remove();
            slides.forEach((slide, i) => { slide.hidden = i !== index; });
            count.textContent = (index + 1) + ' / ' + slides.length;
            if (followImage) slides[index].querySelector('a').focus({ preventScroll: true });
            if (animate) dissolve(previous.querySelector('img'), slides[index].querySelector('img'));
        }

        bindNavigation(gallery, gallery, delta => show(index + delta));
        galleries.set(gallery, { slides, show });
        show(0, false);
    });

    if (typeof viewer.showModal === 'function') {
        const stage = viewer.querySelector('.viewer-stage');
        const caption = viewer.querySelector('.viewer-caption');
        const count = viewer.querySelector('.viewer-count');
        const fullscreen = viewer.querySelector('.viewer-fullscreen');
        const arrows = viewer.querySelectorAll('.gallery-prev, .gallery-next');
        const figures = Array.from(root.querySelectorAll('figure img'), img => img.closest('figure'));
        let group, index, gallery, opener;
        let enteredFullscreen = false;

        function groupFor(figure) {
            const mosaic = figure.closest('.pat-mosaic');
            if (mosaic) return Array.from(mosaic.querySelectorAll(':scope > figure'));

            // Sans groupe explicite, une illustration s'ouvre seule.
            const name = figure.dataset.viewerGroup;
            const chapter = figure.closest('.pat-section');
            if (!name || !chapter) return [figure];
            return figures.filter(item =>
                item.dataset.viewerGroup === name && item.closest('.pat-section') === chapter &&
                !item.closest('[data-gallery], .pat-mosaic') && item.querySelector('a[aria-haspopup="dialog"]')
            );
        }

        function displayPhoto(next) {
            index = (next + group.length) % group.length;
            const figure = group[index];
            const source = figure.querySelector('img');
            const photo = new Image();
            photo.alt = source.alt;
            photo.src = source.currentSrc || source.src;
            // Reprendre les cadrages du drapeau et du recueil de Philidor.
            let ratio;
            if (figure.closest('.flag-feature')) {
                ratio = 785 / 984;
                photo.style.objectPosition = 'center bottom';
            } else {
                const crop = source.classList.contains('philidor-crop') ? 0.9 : 1;
                ratio = Number(source.getAttribute('width')) / (Number(source.getAttribute('height')) * crop);
            }
            photo.style.setProperty('--ratio', ratio);
            const previous = stage.firstElementChild;
            stage.replaceChildren(photo);
            dissolve(previous, photo);
            count.textContent = group.length > 1 ? (index + 1) + ' / ' + group.length : '';
            caption.textContent = figure.querySelector('figcaption').textContent;
        }

        function enableViewer(figure) {
            const img = figure.querySelector('img');
            let link = img.closest('a');
            if (!link) {
                // Ne rendre les illustrations sans lien interactives qu'après chargement.
                if (!img.naturalWidth) {
                    img.addEventListener('load', () => enableViewer(figure), { once: true });
                    return;
                }
                link = document.createElement('a');
                link.href = img.src;
                img.before(link);
                link.append(img);
            }
            link.setAttribute('aria-haspopup', 'dialog');
            link.addEventListener('click', event => {
                if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
                event.preventDefault();
                opener = link;
                gallery = galleries.get(figure.closest('[data-gallery]'));
                group = gallery ? gallery.slides : groupFor(figure);
                arrows.forEach(button => { button.hidden = group.length === 1; });
                displayPhoto(group.indexOf(figure));
                viewer.showModal();
            });
        }
        figures.forEach(enableViewer);

        bindNavigation(viewer, stage, delta => {
            if (group.length > 1) displayPhoto(index + delta);
        });
        viewer.addEventListener('keydown', event => {
            if (event.key !== 'Tab') return;
            const buttons = viewer.querySelectorAll('button:not([hidden])');
            const first = buttons[0];
            const last = buttons[buttons.length - 1];
            if (event.target === (event.shiftKey ? first : last)) {
                event.preventDefault();
                (event.shiftKey ? last : first).focus();
            }
        });
        viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
        viewer.addEventListener('click', event => {
            if (event.target === viewer || event.target === stage) viewer.close();
        });
        viewer.addEventListener('close', () => {
            if (enteredFullscreen && document.fullscreenElement) document.exitFullscreen();
            if (gallery) {
                gallery.show(index, false);
                opener = group[index].querySelector('a');
            }
            stage.replaceChildren();
            opener.focus({ preventScroll: true });
        });

        // La fenêtre occupe déjà la surface du navigateur, y compris sans API Fullscreen.
        fullscreen.hidden = !document.fullscreenEnabled;
        fullscreen.addEventListener('click', async () => {
            try {
                if (document.fullscreenElement) await document.exitFullscreen();
                else {
                    await document.documentElement.requestFullscreen();
                    enteredFullscreen = true;
                }
            } catch {
                fullscreen.hidden = true;
            }
        });
        document.addEventListener('fullscreenchange', () => {
            if (!document.fullscreenElement) enteredFullscreen = false;
            fullscreen.setAttribute('aria-pressed', String(!!document.fullscreenElement));
        });
    }

    if ('IntersectionObserver' in window && !reducedMotion.matches) {
        const arrival = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add('pat-arrival');
                arrival.unobserve(entry.target);
            }
        }, { rootMargin: '0px 0px -12% 0px' });
        root.querySelectorAll('.pat-section > h1, .pat-section > h2, #heritage-vivant, .pat-artisan h2')
            .forEach(title => arrival.observe(title));
    }
})();
