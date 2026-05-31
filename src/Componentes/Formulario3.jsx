
import React from "react";
import { useState,useEffect } from "react";
import {Link} from "react-router-dom";
import estilo from "../Estilos/Formulario3.module.css";


//#################   Formulario 3 #############################3

let Formulario3=()=>{

const [Nombre,setNombre]=useState("");
const [Apellido,setApellido]=useState("");
const [Documento,setDocumento]=useState("");
const [Nacionalidad,setNacionalidad]=useState("");
const [Edad,setEdad]=useState("");
const [DatosPersona,setDatosPersona]=useState([]);
const [Agenda,setAgenda]=useState([]);

let CargarNombre=(nombreIngresado)=>{
    setNombre(nombreIngresado.target.value);
}

let CargarApellido=(apellidoIngresado)=>{
    setApellido(apellidoIngresado.target.value);
}

let CargarDocumento=(documentoIngresado)=>{
    setDocumento(documentoIngresado.target.value);
}

let CargarNacionalidad=(nacionalidadIngresada)=>{
    setNacionalidad(nacionalidadIngresada.target.value);
}

let CargarEdad=(edadIngresada)=>{
    setEdad(edadIngresada.target.value);
}

let FuncionFormulario=(eventoFormulario)=>{
    eventoFormulario.preventDefault();

    
    setAgenda([...Agenda,Nombre+" "+Apellido+", "+Documento+", "+Nacionalidad+", "+Edad+"  "]);

    setNombre('');
    setApellido('');
    setDocumento('');
    setNacionalidad('');
    setEdad('');

}


//################  Return ########################

return(
<>
    <div className={estilo.pagina}>
        
      <form  onSubmit={FuncionFormulario} className={estilo.formulario}>
            
            <h1>Formulario numero 3</h1>

            <div className={estilo.entrada1}>
                <label htmlFor="N">Nombre:</label>
                <input type="text" name="nombre" id="N" required={true} onChange={CargarNombre} value={Nombre} placeholder="Escriba su Nombre" />
            </div>

            <div className={estilo.entrada2}>
                <label htmlFor="A">Apellido:</label>
                <input type="text" id="A" name="apellido" required={true} onChange={CargarApellido} value={Apellido} placeholder="Escriba su Apellido"/>
            </div>
  
             <div className={estilo.entrada3}>
                <label  htmlfor='Doc'>Documento:</label>
                <input  type="text" id="Doc" name="Documento" required={true} onChange={CargarDocumento} value={Documento} placeholder="Escriba su Documento"/>
             </div>

             <div className={estilo.entrada4}>
                <label htmlFor="Nac">Nacionalidad:</label>
                <input type="text" id="Nac" name="Nacionalidad" required={true} onChange={CargarNacionalidad} value={Nacionalidad} placeholder="Escriba su Nacionalidad"/>    
             </div>
   
             <div className={estilo.entrada5}>
                <label htmlfor="Ed">Edad:</label>
                <input type="text" id="Ed" name="Edad" required={true} onChange={CargarEdad} value={Edad}  placeholder="Escriba su Edad"/>
             </div>
  
             <div>
                <button type="submit">Enviar</button>
             </div>
        
        <h1>Listado de las personas ingresadas:</h1>
        <ul>
            {
                Agenda.map((CopiaAgenda,i)=>(
                  
                  <li type="1" key={i}> {CopiaAgenda} </li>

                ))
            }
        </ul>

      </form>
   

    <div className={estilo.link}>
        <Link to="/">Ir a la pagina de inicio</Link>
    </div>

 </div>
</>

)


}

//####################################  exportacion ###################

export default Formulario3;