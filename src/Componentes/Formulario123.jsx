
import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import estilo from "../Estilos/formulario123.module.css";

//#################################  Formulario123  ###################################

const Formulario123=()=>{

const [Nombre,setNombre]=useState("");
const [Apellido,setApellido]=useState("");
const [Documento,setDocumento]=useState("");
const [Personas,setPersonas]=useState(["sda"]);


const CargarNombre=(nombre)=>{

 setNombre(nombre.target.value)

}

const CargarApellido=(apellido)=>{

    setApellido(apellido.target.value)
}

const CargarDocumento=(documento)=>{

    setDocumento(documento.target.value);
}

const DatosDelUsuario=(evento)=>{

    evento.preventDefault();

    

    let nuevaPersona=[Nombre+" ",Apellido+" ",Documento];

    setPersonas([nuevaPersona]);
    
    
}


return(
        <>
           <div className={estilo.contenedorformulario}>
            <form onSubmit={DatosDelUsuario} className={estilo.formulario} method="">

                  <div className={estilo.entrada1}>
                    <label htmlFor="1">Nombre:</label>
                    <input type="text" id="1" name="nombre" onChange={CargarNombre} value={Nombre} placeholder="ingrese su Nombre" required={true} />
                  </div>

                  <div className={estilo.entrada2}>
                    <label htmlFor="2">Apellido:</label>
                    <input type="text" id="2" name="apellido" onChange={CargarApellido} value={Apellido} placeholder="ingrese su Apellido" required={true}/>
                  </div>

                  <div className={estilo.entrada3}>
                    <label htmlFor="3">Documento:</label>
                    <input type="text" id="3" name="documento" onChange={CargarDocumento} value={Documento} placeholder="ingrese su Documento" required={true}/>
                  </div>

                   <div>
                    <button type="submit">Enviar Datos</button>
                   </div>



            </form>
       </div>  

       <div className={estilo.personas}>

       <h2>Lista de Personas</h2> 

                  <ol type="A">
                   <li>{Personas[0]} </li> 
                   <li><p>hola</p></li>
                   <li><p>Chau</p></li>

                  

                  </ol>
                     
                

       </div>
     
        <div>
        <Link   to="/">ir a inicio </Link>
        </div>
    
        </>
)
     


}
 


//########################################################################################

export default Formulario123;
