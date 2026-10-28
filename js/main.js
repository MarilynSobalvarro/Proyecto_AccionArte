// -------- Menu logo animation --------//
const animation = lottie.loadAnimation({
    container: document.getElementById('menu-animacion'),
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: './animations/menu-animation_ES.json'
});

document.getElementById('menu-animacion').addEventListener('click', function() {
    let currentFrame = animation.currentFrame;
    if (currentFrame <= 0) {
        animation.setDirection(1);
        animation.play();
    } 
    else {
        animation.setDirection(-1);
        animation.play();
    }
});

// -------- Menu Dropdown --------//
function menuDropdown() {
    document.getElementById("menu-content").classList.toggle("active");
}