(() => {
    const root = document.querySelector('#instruments');
    const viewer = document.querySelector('.pat-viewer');
    const viewerLabel = viewer.getAttribute('aria-label');
    const gestureTitle = root.querySelector('#gestes').textContent;

    // Sans script, chaque reportage reste un volet natif avec toutes ses légendes.
    function initReports(reports) {
        const list = document.createElement('div');
        list.className = 'report-tabs';
        list.setAttribute('role', 'tablist');
        list.setAttribute('aria-label', 'Rénovation et fabrication des instruments');
        const tabs = [];
        const panels = [];

        function select(index) {
            tabs.forEach((tab, i) => {
                tab.setAttribute('aria-selected', String(i === index));
                tab.tabIndex = i === index ? 0 : -1;
                panels[i].hidden = i !== index;
            });
        }

        reports.querySelectorAll('.drum-report').forEach((report, i) => {
            const panel = report.querySelector('.drum-gallery');
            const tab = document.createElement('button');
            tab.type = 'button';
            tab.id = 'onglet-' + i;
            tab.setAttribute('role', 'tab');
            tab.title = report.querySelector('summary span').textContent;
            tab.textContent = report.dataset.tabLabel;
            panel.id = 'reportage-' + i;
            panel.setAttribute('role', 'tabpanel');
            panel.setAttribute('aria-labelledby', tab.id);
            tab.setAttribute('aria-controls', panel.id);
            tab.addEventListener('click', () => select(i));
            tab.addEventListener('keydown', event => {
                const last = tabs.length - 1;
                const keys = {
                    ArrowLeft: i ? i - 1 : last,
                    ArrowRight: i === last ? 0 : i + 1,
                    Home: 0, End: last
                };
                if (event.altKey || event.ctrlKey || event.metaKey || !Object.hasOwn(keys, event.key)) return;
                event.preventDefault();
                select(keys[event.key]);
                tabs[keys[event.key]].focus();
            });
            tabs.push(tab);
            panels.push(panel);
            list.append(tab);
            report.replaceWith(panel);
        });
        reports.prepend(list);
        select(0);
    }

    function initCarousel(gallery) {
        const gestures = gallery.classList.contains('gesture-gallery');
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
                <button type="button" aria-label="Photographie précédente" class="strip-prev">←</button>
                <button type="button" aria-label="Photographie suivante" class="strip-next">→</button>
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
            caption.textContent = active.querySelector('figcaption').textContent;
            if (followLink) active.querySelector('a').focus({ preventScroll: true });
        }
        // edition.js utilise la même sélection à la fermeture de la visionneuse.
        gallery.carousel = { slides, show };
        show(0, false);

        footer.querySelector('.strip-prev').addEventListener('click', () => show(index - 1));
        footer.querySelector('.strip-next').addEventListener('click', () => show(index + 1));
        gallery.addEventListener('keydown', event => {
            if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            show(index + (event.key === 'ArrowRight' ? 1 : -1));
        });

        if (gestures) {
            gallery.setAttribute('role', 'group');
            const more = document.createElement('button');
            more.type = 'button';
            more.className = 'gesture-open';
            more.setAttribute('aria-label', 'Ouvrir la fiche du geste');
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

    initReports(root.querySelector('.reports'));
    root.querySelectorAll('[data-gallery]').forEach(initCarousel);
    root.addEventListener('click', event => {
        if (!event.target.closest('figure a')) return;
        const gesture = !!event.target.closest('.gesture-gallery');
        viewer.classList.toggle('gesture-view', gesture);
        viewer.setAttribute('aria-label', gesture ? gestureTitle : viewerLabel);
    }, true);
})();
