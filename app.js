const toggleButton = document.querySelector('[data-menu-toggle]');
const sidebar = document.getElementById('sidebar');

if (toggleButton && sidebar) {
    const syncState = (isOpen) => {
        document.body.classList.toggle('sidebar-open', isOpen);
        toggleButton.setAttribute('aria-expanded', String(isOpen));
    };

    syncState(false);

    toggleButton.addEventListener('click', () => {
        const nextState = !document.body.classList.contains('sidebar-open');
        syncState(nextState);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024) {
            syncState(false);
        }
    });
}
