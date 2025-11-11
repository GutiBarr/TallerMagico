const arrastrable = document.querySelectorAll(".arrastrable");

const forja = document.getElementById("forja");
const carpinteria = document.getElementById("carpinteria");
const alquimia = document.getElementById("alquimia");

const contadorlingote = document.getElementById("contadorlingote");
const contadorflecha = document.getElementById("contadorflecha");
const contadorbomba = document.getElementById("contadorbomba");

const sonidoForja = new Audio("sonidos/sonidoForja.mp3");
const sonidoMadera = new Audio("sonidos/sonidoMadera.mp3");
const sonidoPolvora = new Audio("sonidos/sonidoAlquimia.mp3");

arrastrable.forEach(function(elemento) {
  elemento.addEventListener("dragstart", function(event) {
    event.dataTransfer.setData("text/plain", event.target.id);
    elementoArrastrado = event.target;
  });
});

forja.addEventListener("dragover", function(event) {
  event.preventDefault();
  if (elementoArrastrado && elementoArrastrado.classList.contains("hierro")) {
    forja.style.backgroundColor = "green";
  } else {
    forja.style.backgroundColor = "red";
    event.dataTransfer.dropEffect = "none";
    event.dataTransfer.dr
  }
});

forja.addEventListener("dragleave", function(){
    forja.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
})

forja.addEventListener("drop", function(event){
    event.preventDefault();
    const id = event.dataTransfer.getData("text/plain");
    const element = document.getElementById(id);
    if (element.classList.contains("hierro")) {
    forja.appendChild(element);
    forja.removeChild(element);
    contadorlingote.textContent = parseInt(contadorlingote.textContent) + 1;
    sonidoForja.play();
    forja.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
    } else{
        forja.style.backgroundColor = "rgba(255, 255, 255, 0.15)";}
});

carpinteria.addEventListener("dragover", function(event) {
  event.preventDefault();
  if (elementoArrastrado && elementoArrastrado.classList.contains("madera")) {
    carpinteria.style.backgroundColor = "green";
  } else {
    carpinteria.style.backgroundColor = "red";
    event.dataTransfer.dropEffect = "none";
  }
});

carpinteria.addEventListener("dragleave", function(){
    carpinteria.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
})

carpinteria.addEventListener("drop", function(event){
    event.preventDefault();
    const id = event.dataTransfer.getData("text/plain");
    const element = document.getElementById(id);
    if (element.classList.contains("madera")) {
    carpinteria.appendChild(element);
    carpinteria.removeChild(element);
    contadorflecha.textContent = parseInt(contadorflecha.textContent) + 1;
    sonidoMadera.play();
    carpinteria.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
    } else{
        alert("No se trabaja ese elemento aqui")
        carpinteria.style.backgroundColor = "rgba(255, 255, 255, 0.15)";}
});

alquimia.addEventListener("dragover", function(event) {
  event.preventDefault();
  if (elementoArrastrado && elementoArrastrado.classList.contains("polvora")) {
    alquimia.style.backgroundColor = "green";
  } else {
    alquimia.style.backgroundColor = "red";
    event.dataTransfer.dropEffect = "none";
  }
});

alquimia.addEventListener("dragleave", function(){
    alquimia.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
})

alquimia.addEventListener("drop", function(event){
    event.preventDefault();
    const id = event.dataTransfer.getData("text/plain");
    const element = document.getElementById(id);
    if (element.classList.contains("polvora")) {
    alquimia.appendChild(element);
    alquimia.removeChild(element);
    contadorbomba.textContent = parseInt(contadorbomba.textContent) + 1;
    sonidoPolvora.play();
    alquimia.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
    } else{
        alert("No se trabaja ese elemento aqui")
        alquimia.style.backgroundColor = "rgba(255, 255, 255, 0.15)";}
});




