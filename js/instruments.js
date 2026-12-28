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

    initReports(root.querySelector('.reports'));
    root.addEventListener('click', event => {
        if (!event.target.closest('figure a')) return;
        const gesture = !!event.target.closest('.gesture-gallery');
        viewer.classList.toggle('gesture-view', gesture);
        viewer.setAttribute('aria-label', gesture ? gestureTitle : viewerLabel);
    }, true);
})();
