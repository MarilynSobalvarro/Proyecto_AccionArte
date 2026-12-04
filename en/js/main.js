// -------- Menu logo animation --------//
const animation = lottie.loadAnimation({
    container: document.getElementById('menu-animacion'),
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: '/en/animations/menu-animation_EN.json'
});

const logoMobile = document.getElementById('logo-mobile');
const btnDonar = document.getElementById('btn-donar');

document.getElementById('menu-animacion').addEventListener('click', function() {
    let currentFrame = animation.currentFrame;
    if (currentFrame <= 0) {
        animation.setDirection(1);
        animation.play();
        logoMobile.classList.add('hidden');
        btnDonar.classList.remove('hidden');
    } 
    else {
        animation.setDirection(-1);
        animation.play();
        logoMobile.classList.remove('hidden');
        btnDonar.classList.add('hidden');
    }
});

// -------- Menu Dropdown --------//
function menuDropdown() {
    document.getElementById("menu-content").classList.toggle("active");
}