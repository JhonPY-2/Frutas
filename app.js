const banano = document.getElementById('banano')
const manzana = document.getElementById('manzana')
const pera = document.getElementById('pera')
const uva = document.getElementById('uva')

const body = document.querySelector('body')

banano.addEventListener('click',function(){
    body.style.backgroundImage="url('imagenes/banana-fondo.jfif')";
}
)

manzana.addEventListener('click',function(){
    body.style.backgroundImage="url('imagenes/manzana-fondo.jpg')";
}
)

pera.addEventListener('click',function(){
    body.style.backgroundImage="url('imagenes/pera-fondo.jpg')";
}
)
uva.addEventListener('click',function(){
    body.style.backgroundImage="url('imagenes/uva-fondo.jpg')";
}
)