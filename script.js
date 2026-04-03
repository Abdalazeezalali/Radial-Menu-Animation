let isOpen = false;

function toggleMenu() {
    const menu = document.getElementById('menu');
    const items = document.querySelectorAll('.menu-item');
    const radius = 110;

    isOpen = !isOpen;

    if (isOpen) {
        menu.classList.add('active');
        items.forEach((item, i) => {
            const angle = (i * 45) * (Math.PI / 180);
            const x = Math.round(Math.cos(angle - Math.PI / 2) * radius);
            const y = Math.round(Math.sin(angle - Math.PI / 2) * radius);

            item.style.transform = `translate(${x}px, ${y}px) scale(1)`;
        });
    } else {
        menu.classList.remove('active');
        items.forEach(item => {
            item.style.transform = `translate(0, 0) scale(0)`;
        });
    }
}