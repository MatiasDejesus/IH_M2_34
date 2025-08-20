const numeroUsuario = document.getElementById ("numerousuario"); 
const nombreSH = document.getElementById("nombresh");
const imagenSH = document.getElementById("imagensh");
const habilidadSH = document.getElementById("habilidadsh");
const mostrarSH = document.getElementById("mostrarsh");

 mostrarSH.addEventListener('click', mostarSuperheroe);

     function mostarSuperheroe (){
     let id = numeroUsuario.value;
     let SH =  `https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/id/${id}.json`;

        fetch(SH)
        .then(response => response.json())
        .then(data => {

            
        nombreSH.innerHTML = data.name;
        habilidadSH.innerHTML = data.powerstats.intelligence;
        imagenSH.src = `${data.images.sm}`;
  })

 .catch((err) => console.log(err))

  }

function mostrarVariosSuperheroes() {

    // Array de IDs que quieres mostrar

    const ids = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17 , 18, 19]; // Ejemplo: Spider-Man, Batman, etc.
    
    ids.forEach(id => {
        let SH = `https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/id/${id}.json`;

        fetch(SH)
        .then(response => response.json())
        .then(data => {
            let card = document.createElement('div');
            card.classList.add("card");

            let imagenSH = document.createElement('img');
            imagenSH.src = data.images.sm;
            
            let nombreSH = document.createElement('p');
            nombreSH.innerHTML = data.name;
            
            card.appendChild(imagenSH);
            card.appendChild(nombreSH);
            
            contenedor.appendChild(card);
        })
        .catch((err) => console.log("Error con ID", id, err));
    });
}


const mostrarvariosSH = document.getElementById("mostrarvariossh");
mostrarvariosSH.addEventListener('keyup',verificarEnter)
mostrarvariosSH.addEventListener('click',mostrarVariosSuperheroes)

function verificarEnter(event){
    if(event.key =="Enter"){
        mostrarVariosSuperheroes();
    };
}

