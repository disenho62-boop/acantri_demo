
const btnfiltro = document.querySelectorAll(
    '.contenedor-btn-filtro button'
);

const cards = document.querySelectorAll(
    '.contenedor-galeria-proyectos .card-galeria'
);

const handleFillter = (category) => {

    cards.forEach((cardgaleria) => {

        // Obtener todas las categorías del proyecto
        const categorias = cardgaleria.dataset.category
            .trim()
            .split(/\s+/);

        // Comprobar si contiene la categoría seleccionada
        const shouldShow =
            category === 'all' ||
            categorias.includes(category);

        // Mostrar u ocultar proyecto
        cardgaleria.classList.toggle('hidden', !shouldShow);

    });

    // Actualizar botón activo
    btnfiltro.forEach((button) => {

        const isActive = button.dataset.category === category;

        button.classList.toggle('active', isActive);

    });

};

// Eventos de los botones
btnfiltro.forEach((button) => {

    button.addEventListener('click', () => {

        handleFillter(button.dataset.category);

    });

});




//
// const btnfiltro = document.querySelectorAll('.contenedor-btn-filtro button')
//  const cards = document.querySelectorAll('.contenedor-galeria-proyectos .card-galeria')

//const handleFillter = (category) => {
//    cards.forEach((cardgaleria) => {
//        const shouldShow = category === 'all' || cardgaleria.dataset.category === category;
//        cardgaleria.classList.toggle('hidden', !shouldShow);
//    })
//
//    btnfiltro.forEach((button) => {
//        const isActive = button.dataset.category === category;
//        button.classList.toggle('active', isActive)
//    })
//}
//
//btnfiltro.forEach((button) => {
//    button.addEventListener('click', () => handleFillter(button.dataset.category))
//})
