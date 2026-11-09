document.addEventListener('DOMContentLoaded', function(){
    const slides = document.querySelectorAll('.slide');
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');
    const indicator = document.getElementById('indicator');
    const counter = document.getElementById('counter');

    let indiceActual = 0;

    slides.forEach(function(slide, indice){
        const dot = document.createElement('button');
        dot.classList.add('dot');
        dot.setAttribute('arial-label', 'Ir a la imagen' + (indice + 1));

        if (indice === 0) {
            dot.classList.add('active');
        }

        dot.addEventListener('click', function(){
            irAlSlide(indice);
        });

        indicator.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function irAlSlide(nuevoIndice){
        if (nuevoIndice >= slides.length) {
            indiceActual = 0;
        } else if (nuevoIndice < 0) {
            indiceActual = slides.length - 1;
        } else {
            indiceActual = nuevoIndice;
        }

        slides.forEach(function(slide){
            slide.classList.remove('active');
        });

        slides[indiceActual].classList.add('active');

        dots.forEach(function(dot){
            dot.classList.remove('active');
        });

        dots[indiceActual].classList.add('active')

        counter.textContent = 'Imagen ' + (indiceActual + 1) + ' de ' + slides.length;
    }

    btnNext.addEventListener('click', function(){
        irAlSlide(indiceActual + 1);
    });

    btnPrev.addEventListener('click', function(){
        irAlSlide(indiceActual - 1);
    });

    setInterval(function(){
        irAlSlide(indiceActual + 1);
    }, 5000);

    document.addEventListener('keydown', function(event){
        if (event.key === "ArrowRight") {
            irAlSlide(indiceActual + 1)
        } else if (event.key === "ArrowLeft") {
            irAlSlide(indiceActual - 1)
        }
    });
});