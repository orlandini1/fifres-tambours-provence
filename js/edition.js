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

    function initCarousel(gallery) {
        const gestures = gallery.classList.contains('gesture-gallery');
        const sheets = gallery.dataset.gallery === 'fiches';
        if (sheets && typeof viewer.showModal !== 'function') return;
        const slides = Array.from(gallery.querySelectorAll(':scope > figure'));
        for (const slide of slides) {
            const img = slide.querySelector('img');
            img.style.setProperty('--ratio', img.getAttribute('width') / img.getAttribute('height'));
        }
        const viewport = document.createElement('div');
        viewport.className = 'photo-strip';
        viewport.append(...slides);
        const footer = document.createElement('div');
        footer.className = 'strip-footer';
        footer.innerHTML = `
            <div class="strip-status" aria-live="polite" aria-atomic="true">
                <span class="strip-count"></span>
                <span class="strip-caption"></span>
            </div>
            <div class="strip-buttons">
                <button type="button" aria-label="Photographie précédente" class="strip-prev"></button>
                <button type="button" aria-label="Photographie suivante" class="strip-next"></button>
            </div>`;
        gallery.append(viewport, footer);
        gallery.classList.add('carousel');
        const caption = footer.querySelector('.strip-caption');
        const count = footer.querySelector('.strip-count');
        let index = 0;

        // Préparer le premier balayage sans charger les autres onglets.
        function prepareNeighbours() {
            const n = slides.length;
            for (let offset = gestures ? -2 : -1; offset <= 2; offset++) {
                slides[(index + offset + n) % n].querySelector('img').loading = 'eager';
            }
        }
        if ('IntersectionObserver' in window) {
            const approach = new IntersectionObserver(entries => {
                if (!entries.some(entry => entry.isIntersecting)) return;
                prepareNeighbours();
                approach.disconnect();
            }, { rootMargin: '400px 0px' });
            approach.observe(viewport);
        }

        // Les figures restent dans l'ordre d'origine, y compris au bouclage.
        function show(next, animate = true) {
            const followLink = slides[index].contains(document.activeElement);
            const n = slides.length;
            index = (next + n) % n;
            viewport.classList.toggle('sliding', animate);
            slides.forEach((slide, i) => {
                let position = (i - index + n) % n;
                if (position > n / 2) position -= n;
                // Dans le triptyque, l'aperçu qui change de côté rentre par le bord.
                if (n === 3) {
                    const previous = Number(slide.style.getPropertyValue('--position'));
                    slide.classList.toggle('wrap-preview', animate && Math.abs(position - previous) > 1);
                }
                slide.hidden = Math.abs(position) > 2;
                slide.style.setProperty('--position', position);
                slide.classList.toggle('current', i === index);
                slide.inert = i !== index;
                slide.querySelector('a').tabIndex = i === index ? 0 : -1;
                slide.setAttribute('aria-hidden', String(i !== index));
            });
            if (animate) prepareNeighbours();
            const active = slides[index];
            count.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
            caption.textContent = active.querySelector(sheets ? 'figcaption h3' : 'figcaption').textContent;
            if (followLink) active.querySelector('a').focus({ preventScroll: true });
        }
        galleries.set(gallery, { slides, show });
        show(0, false);

        footer.querySelector('.strip-prev').addEventListener('click', () => show(index - 1));
        footer.querySelector('.strip-next').addEventListener('click', () => show(index + 1));
        gallery.addEventListener('keydown', event => {
            if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            show(index + (event.key === 'ArrowRight' ? 1 : -1));
        });

        if (!gallery.hasAttribute('role')) gallery.setAttribute('role', 'group');
        if (gestures) {
            const more = document.createElement('button');
            more.type = 'button';
            more.className = 'gesture-open';
            more.setAttribute('aria-label', sheets ? 'Ouvrir la fiche de la tenue' : 'Ouvrir la fiche du geste');
            more.setAttribute('aria-haspopup', 'dialog');
            more.textContent = '+';
            more.addEventListener('click', () => {
                slides[index].querySelector('a').click();
                if (viewer.open) viewer.addEventListener('close', () => more.focus({ preventScroll: true }), { once: true });
            });
            viewport.append(more);
        }

        // Laisser le défilement vertical et le zoom à deux doigts au navigateur.
        let drag;
        let suppressClick = false;
        viewport.addEventListener('dragstart', event => event.preventDefault());
        viewport.addEventListener('pointerdown', event => {
            if (!event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
            suppressClick = false;
            drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
        });
        viewport.addEventListener('pointermove', event => {
            if (event.pointerId !== drag?.id) return;
            const dx = event.clientX - drag.x;
            if (!suppressClick) {
                if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(event.clientY - drag.y)) return;
                suppressClick = true;
                viewport.setPointerCapture(event.pointerId);
                viewport.classList.remove('sliding');
            }
            const limit = slides[index].offsetWidth;
            viewport.style.setProperty('--drag', Math.max(-limit, Math.min(dx, limit)) + 'px');
        });
        function release(event) {
            if (event.pointerId !== drag?.id) return;
            const dx = event.clientX - drag.x;
            drag = null;
            if (!suppressClick) return;
            viewport.classList.add('sliding');
            viewport.style.removeProperty('--drag');
            if (event.type === 'pointerup' && Math.abs(dx) >= 36) show(index - Math.sign(dx));
        }
        viewport.addEventListener('pointerup', release);
        viewport.addEventListener('pointercancel', release);
        viewport.addEventListener('pointerleave', release);
        viewport.addEventListener('click', event => {
            if (!event.detail || event.target.closest('button')) return;
            if (suppressClick) {
                event.preventDefault();
                event.stopPropagation();
                return;
            }
            const rect = slides[index].getBoundingClientRect();
            if (event.clientX < rect.left) show(index - 1);
            if (event.clientX > rect.right) show(index + 1);
        }, true);
    }

    root.querySelectorAll('[data-gallery]').forEach(gallery => {
        if (gallery.matches('.drum-gallery, .gesture-gallery, .flag-artisans')) {
            initCarousel(gallery);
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

    // Un seul dessin pour les carrousels et la frise, y compris en paysage sur téléphone.
    const mobileArrows = window.matchMedia('(max-width: 760px), (pointer: coarse) and (max-height: 500px)');
    const directions = root.querySelectorAll('.strip-buttons button, .frejus-controls button');
    function renderArrows() {
        for (const button of directions) {
            const previous = button.matches('.strip-prev, .earlier');
            const vector = mobileArrows.matches || !!button.closest('[data-gallery="fiches"]');
            button.classList.toggle('vector-arrow', vector);
            if (!vector) {
                // Conserver le rendu typographique validé sur ordinateur.
                button.textContent = previous ? '←' : '→';
                continue;
            }
            // Réflexion dans le repère du SVG autour de x = 11, sans transformer le bouton.
            const mirror = previous ? 'transform="matrix(-1 0 0 1 22 0)"' : '';
            button.innerHTML = `<svg width="22" height="18" viewBox="0 0 22 18" aria-hidden="true" focusable="false">
                <path ${mirror} d="M2 9H20 M13 2L20 9L13 16" fill="none" stroke="currentColor"
                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;
        }
    }
    renderArrows();
    mobileArrows.addEventListener('change', renderArrows);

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
            // Garder les paragraphes des fiches et leur légende dans le HTML sans script.
            const sheet = figure.querySelector('.tenue-sheet');
            if (sheet) {
                caption.replaceChildren(sheet.cloneNode(true));
            } else {
                const text = figure.querySelector('.gesture-text') || figure.querySelector('figcaption');
                caption.textContent = text.textContent;
            }
            caption.scrollTop = 0;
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
                if (figure.closest('[data-gallery="fiches"]')) {
                    viewer.classList.add('sheet-view');
                    caption.tabIndex = 0;
                }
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
            const controls = viewer.querySelectorAll('button:not([hidden]), .viewer-caption[tabindex="0"]');
            const first = controls[0];
            const last = controls[controls.length - 1];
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
            if (viewer.classList.contains('sheet-view')) {
                viewer.classList.remove('sheet-view');
                caption.removeAttribute('tabindex');
            }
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
