// ===== EJERCICIO 1 =====

// 1. Modifica el contenido del título, poniéndole tu nombre.
let titulo = document.getElementById('titulo');
titulo.innerText=" Julia Bosianek";

// 2. Modifica la imagen que muestra el segundo artículo
let imagen2 = document.querySelectorAll('article img')[1];
imagen2.src="noticia4.jpg";

//3. Oculta el último articulo.
let articulos = document.querySelectorAll('article');
let articulooculto = articulos[articulos.length -1];
articulooculto.style.display="none";

// 4. Recorre los artículos y añade al inicio de la cabecera el número de noticia (1- Hospitalizado...)
for(let i=0; i<articulos.length; i++){
    let cabecera = articulos[i].querySelector('div');
    cabecera.innerText = (i+1) + "- " + cabecera.innerText;
}

// 5. Añade la clase cabecera (ya esta declarada en los estilos), al primer div de cada artículo.
for(let i=0; i<articulos.length; i++){
    let cabecera = articulos[i].querySelector('div');
    cabecera.classList.add('cabecera');
}

// 6. Busca en todos los artículos donde aparece la cadena "Servicio Murciano de Salud", y sustitúyela por "S.M.S" (¿método replace de cadenas?).
    for (let i= 0; i<articulos.length; i++){
        let contenido = articulos[i].innerHTML;
        contenido = contenido.replace(/Servicio Murciano de Salud/g, "S.M.S.");
        articulos[i].innerHTML = contenido;
    }