document.addEventListener('DOMContentLoaded', function(){
    const slides = document.querySelectorAll('.slide');
    const btnAnterior = document.getElementById('btnAnterior');
    const btnSiguiente = document.getElementById('btnSiguiente');
    const indicadores = document.getElementById('indicadores');
    const contador = document.getElementById('contador');

    let indiceActual = 0;

    slides.forEach(function(slide, indice){
        const punto = document.createElement('button');
        punto.classList.add('punto');
        punto.setAttribute('arial-label', 'Ir a la imagen' + (indice + 1));

        if (indice === 0) {
            punto.classList.add('activo');
        }

        punto.addEventListener('click', function(){
            irAlSlide(indice);
        });

        indicadores.appendChild(punto);
    });

    const puntos = document.querySelectorAll('.punto');

    function irAlSlide(nuevoIndice){
        if (nuevoIndice >= slides.length) {
            indiceActual = 0;
        } else if (nuevoIndice < 0) {
            indiceActual = slides.length - 1;
        } else {
            indiceActual = nuevoIndice;
        }

        slides.forEach(function(slide){
            slide.classList.remove('activa');
        });

        slides[indiceActual].classList.add('activa');

        puntos.forEach(function(punto){
            punto.classList.remove('activo');
        });

        puntos[indiceActual].classList.add('activo')

        contador.textContent = 'Imagen ' + (indiceActual + 1) + ' de ' + slides.length;
    }

    btnSiguiente.addEventListener('click', function(){
        irAlSlide(indiceActual + 1);
    });

    btnAnterior.addEventListener('click', function(){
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