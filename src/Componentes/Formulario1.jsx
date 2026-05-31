
import React from "react";
import { useState } from "react";
import {Link} from "react-router-dom";
import estilo from '../Estilos/Formulario1.module.css';


//########################################## Formulario1 ##########################################


let Formulario1=()=>{

 const [Nombre,setNombre]=useState([""]);
 const [Apellido,setApellido]=useState([""]);
 const [Documento,setDocumento]=useState([""]);
 const [Provincia,setProvincia]=useState([""]);
 const [Pais,setPais]=useState(["Argentina"]);


 let CargarNombre=(nombreNuevo)=>{

    setNombre(nombreNuevo.target.value);
    
 }

 let CargarApellido=(nuevoApellido)=>{

    setApellido(nuevoApellido.target.value);

 }

 let CargarDocumento=(nuevoDocumento)=>{

    setDocumento(nuevoDocumento.target.value);

 }

 let CargarDNI=(nuevoDocumento)=>{

    setDocumento(nuevoDocumento.target.value);
 }
   

 let CargarProvincia=(nuevaProvincia)=>{

    setProvincia(nuevaProvincia.target.value);
 }

 let CargarPais=(nuevoPais)=>{

    setPais(nuevoPais.target.value);

 }
   

 let Formulario=(eventoFormulario)=>{

        eventoFormulario.preventDefault();
        setNombre("");
        setApellido("");
        setDocumento("");
        setPais("");
        setProvincia("");


 }
    



 return(

    <>

   <div className={estilo.fondo}>
    
      <form onSubmit={Formulario} className={estilo.formulario}>

          <h1>Formulario a llenar</h1>
             
              <div className={estilo.entrada} >
                    <label htmlFor="N">Nombre:</label>
                    <input type="text" id="N" name="nombre" required={true} onChange={CargarNombre} value={Nombre} />
              </div>

              <div className={estilo.entrada}>
                    <label htmlFor="A">Apellido:</label>
                    <input type="text" id="A" name="apellido" required={true} onChange={CargarApellido}  value={Apellido} />
              </div>


            <div className={estilo.entrada}>
                 <label htmlFor="D">Documento:</label>
                 <input type="text" id="D" name="documento" required={true} onChange={CargarDNI} value={Documento}/>     
            </div>

            <div className={estilo.entrada}>
                <label htmlFor="P">Provincia:</label>
                <input type="text" id="P" name="provincia" required={true} onChange={CargarProvincia} value={Provincia} />
            </div>

           <div className={estilo.entrada}>
                <label htmlFor="Pa">Pais:</label>
                <input type="text" id="Pa" name="pais" required={true} onChange={CargarPais} value={Pais}/>
           </div>

          
           <div className={estilo.enviar}>
                 <button type="submit">Enviar:</button>
           </div>



      </form>



      <div className={estilo.inicio}>
      <Link to="/" className={estilo.Link}>Ir a la página de inicio</Link>
      </div>
    
    
 </div>
    
    </>
 )




}


//####################################################################################################


export default Formulario1;