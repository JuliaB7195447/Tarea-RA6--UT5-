// 1. Un título con tu nombre.
let titulo = document.createElement('h1');
titulo.innerText='Julia Bosianek';
document.body.append(titulo);

// 2. Un elemento contenedor, que contendrá los artículos de la tienda.
let contenedor = document.createElement('div');
document.body.append(contenedor);

// 3. Cada artículo contiene un nombre, una descripción, un precio y una imagen. Estos datos los leemos 
// del array datos, que tenemos disponible en el archivo datos.js y ya se encuentra cargado en la web
for (let i = 0; i < datos.length; i++) {

    let articulo = document.createElement("div");
    let nombre = document.createElement("h2");
    let descripcion = document.createElement("p");
    let precio = document.createElement("p");
    let imagen = document.createElement("img");

    // --- 4. Añade las clases necesarias a los elementos y completa el archivo estilos.css para conseguir un aspecto similar al del enunciado. ---
    // las añado en medio de punto 3, pq si los sacaba fuera de bucle no iban
    contenedor.classList.add("contenedor");
    articulo.classList.add("articulo");
    nombre.classList.add("nombre-articulo");
    descripcion.classList.add("descripcion");
    precio.classList.add("precio");
    imagen.classList.add("imagen");

    // meto contenido
    nombre.innerText = datos[i].nombre;
    descripcion.innerText = datos[i].descripcion;
    precio.innerText = datos[i].precio + "€";
    imagen.src = datos[i].imagen;

    //los añado al articulo
    articulo.append(nombre);
    articulo.append(descripcion);
    articulo.append(precio);
    articulo.append(imagen);

    // y el articulo al contenedor
    contenedor.append(articulo);
}

// NOTA: El ejemplo contiene 8 artículos, pero el código generado debería funcionar con cualquier número de artículos.
