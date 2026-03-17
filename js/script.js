const crearInput=()=> {
      let cantidad = Number(document.getElementById("cantidad").value);
      let contenedor = document.getElementById("contenedor");
      contenedor.innerHTML = "";
    
      let i = 1;
      while(i <= cantidad){
        
       contenedor.innerHTML += ` 
     <input type="number" id="notas${i}" placeholder="Ingrese su nota${i}">`;
        i++;
      }
      
    }

  const calcular=()=>{

    let cantidad = Number(document.getElementById("cantidad").value);
    let suma = 0;
    
    for(let i = 1; i <= cantidad; i++){

        let notas = Number(document.getElementById("notas" + i).value);
        suma += notas;
    }

    let promedio = suma / cantidad

    let resultado = document.getElementById("resultado")
   resultado.innerHTML=`El promedio de las notas es ${promedio}`

  }

   