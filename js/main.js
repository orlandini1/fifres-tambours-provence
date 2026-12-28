const d=document.querySelector('#lightbox');if(d){document.querySelectorAll('.zoom').forEach(b=>b.addEventListener('click',()=>{const im=b.querySelector('img');document.querySelector('#large-photo').src=im.src;document.querySelector('#large-photo').alt=im.alt;document.querySelector('#photo-caption').textContent=im.alt;d.showModal()}));document.querySelector('#close-photo').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});}

// Le panneau natif reste utilisable même sans ce complément de gestion du focus.
(() => {
    const menu = document.getElementById('site-menu');
    if (!menu?.showPopover) return;
    // Repli pour les navigateurs sans animation liée au défilement.
    if (!CSS.supports('(animation-timeline: scroll(root)) and (animation-range: 0px 1px)')) {
        const header = menu.closest('header');
        document.documentElement.style.setProperty('--header-height', 'var(--compact-height)');
        let travel;
        let lastFold;
        function followScroll() {
            const fold = Math.min(1, Math.max(0, window.scrollY / travel));
            if (fold === lastFold) return;
            header.style.setProperty('--fold', fold);
            lastFold = fold;
        }
        function measure() {
            travel = parseFloat(getComputedStyle(header).getPropertyValue('--travel'));
            followScroll();
        }
        measure();
        window.addEventListener('resize', measure);
        window.addEventListener('scroll', followScroll, { passive: true });
    }
    const opener = document.querySelector('.menu-open');
    const close = menu.querySelector('.menu-close');
    const last = menu.querySelector('a:last-of-type');

    menu.addEventListener('keydown', event => {
        if (event.key !== 'Tab') return;
        if (event.shiftKey ? event.target === close : event.target === last) {
            event.preventDefault();
            (event.shiftKey ? last : close).focus();
        }
    });

    menu.addEventListener('toggle', event => {
        if (event.newState === 'closed') opener.focus({ preventScroll: true });
    });
})();
