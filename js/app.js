let libros = [];

let filtroActual = "";
let busquedaActual = "";

function guardarLocalStorage(){
    localStorage.setItem("libros", JSON.stringify(libros));
}

function agregar(){
    let inputTitulo = document.getElementById("titulo");
    let inputAutor = document.getElementById("autor");
    let selectLeido = document.getElementById("leido");

    let titulo = inputTitulo.value;
    let autor = inputAutor.value;
    let leido = selectLeido.value;

    if(leido === "leido"){
        leido = true;
    }else{
        leido = false;
    }

    if(titulo.trim() === "" || autor.trim() === ""){
        alert("Completa todos los campos");
        return;
    }

    libros.push({
        titulo: titulo,
        autor: autor,
        leido: leido,
    })

    inputTitulo.value = "";
    inputAutor.value = "";
    selectLeido.value = "";

    actualizarLibro();
}

//Busqueda
let inputBuscar = document.getElementById("input-buscar");

inputBuscar.addEventListener("input", () => {
    busquedaActual = inputBuscar.value;
    mostrarLibros(filtroActual, busquedaActual);
})

function mostrarLibros(filtro = "", busqueda = ""){
    let sectionLibros = document.getElementById("libros");
    sectionLibros.innerHTML = "";

    libros.forEach((libro, index) => {
        if(!libro.titulo.toLowerCase().includes(busqueda.toLowerCase()) && 
            !libro.autor.toLowerCase().includes(busqueda.toLowerCase())){
            return;
        }

        if(filtro === "leido" && !libro.leido){
            return;
        }

        if(filtro === "no-leido" && libro.leido){
            return;
        }

        let divLibro = document.createElement("div");
        let h2Titulo = document.createElement("h2");
        let pAutor = document.createElement("p");
        let pLeido = document.createElement("p");
        let divCrud = document.createElement("div");
        let btnEliminar = document.createElement("button");
        let btnEditar = document.createElement("button");

        //Asignar Valor
        h2Titulo.innerText = libro.titulo;
        pAutor.innerText = "Autor: " + libro.autor;
        btnEliminar.innerText = "Eliminar";
        btnEditar.innerText = "Editar";


        //Asignar clases
        divLibro.classList.add("libro");
        btnEliminar.classList.add("boton");
        btnEditar.classList.add("boton");
        divCrud.classList.add("card-crud");

        if(libro.leido){
            pLeido.innerText = "Leido";
        }else{
            pLeido.innerText = "No Leido";
        }

        //Evento Cambiar Leido
        pLeido.addEventListener("click", () => {
            libro.leido = !libro.leido;
            actualizarLibro();
        })

        if(libro.leido){
            pLeido.classList.add("leido");
        }else{
            pLeido.classList.add("no-leido");
        }
        //Evento Eliminar
        btnEliminar.addEventListener("click", () => {
            libros.splice(index, 1);
            actualizarLibro();
        })

        //Evento Editar
        btnEditar.addEventListener("click", () => {
            let nuevoTitulo =prompt("Titulo:", libro.titulo);
            let nuevoAutor = prompt("Autor:", libro.autor);

            if(nuevoTitulo !== null &&  nuevoAutor !== null){
                if(nuevoTitulo.trim() !== "" && nuevoAutor.trim() !== ""){
                    libro.titulo = nuevoTitulo;
                    libro.autor = nuevoAutor;
                }else{
                    alert("Completa todos los campos");
                    return;
                }
            }

            actualizarLibro();
        })

        divLibro.appendChild(h2Titulo);
        divLibro.appendChild(pAutor);
        divLibro.appendChild(pLeido);
        divLibro.appendChild(divCrud);
        divCrud.appendChild(btnEliminar);
        divCrud.appendChild(btnEditar);

        sectionLibros.appendChild(divLibro);

    })
}

function filtrar(tipo){
    filtroActual = tipo;
    mostrarLibros(filtroActual, busquedaActual);
}

function cargarLibros(){
    let datos = localStorage.getItem("libros");
    if(datos){
        libros = JSON.parse(datos);
        mostrarLibros();
        contador();
    }

}

cargarLibros();

function actualizarLibro(){
    mostrarLibros(filtroActual, busquedaActual);
    guardarLocalStorage();
    contador();
}

function contador(){
    let todos = document.getElementById("todos");
    let leidos = document.getElementById("leidos");
    let noLeidos = document.getElementById("no-leidos");

    let contadorTodos = libros.length;
    let contadorLeidos = 0;
    let contadorNoLeidos = 0;

    libros.forEach((libro) => {
        if(libro.leido){
            contadorLeidos++;
        }else{
            contadorNoLeidos++;
        }
    })

    todos.innerText = contadorTodos;
    leidos.innerText = contadorLeidos;
    noLeidos.innerText = contadorNoLeidos;
}

