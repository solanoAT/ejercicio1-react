
import React from "react";
import {useState} from "react";
import { Link } from "react-router-dom";
import estilo from "../Estilos/FormularioNuevo.module.css";

//################################ FormularioNuevo #######################################

const FormularioNuevo=()=>{

    const [Nombre,setNombre]=useState("");
    const [Apellido,setApellido]=useState("");
    const [Documento,setDocumento]=useState("");
    const [Provincia,setProvincia]=useState("");



    const CargarNombre=(nuevoNombre)=>{

        setNombre(nuevoNombre.target.value);
    }

    const CargarApellido=(nuevoApellido)=>{

        setApellido(nuevoApellido.target.value);
    }

    const CargarDocumento=(nuevoDocumento)=>{

        setDocumento(nuevoDocumento.target.value);
    }

    const CargarProvincia=(nuevaProvincia)=>{

        setProvincia(nuevaProvincia.target.value);
    }

    const FuncionFormulario=(event)=>{

        event.preventdefault();




    }

    //####################################################################################

    return(
        <>
    
       <div className={estilo.fondo}>

            <form  className={estilo.formulario} onSubmit={FuncionFormulario}>


           
                <div className={estilo.entrada}>
                <label htmlFor="1485">Nombre:</label>
                <input type="text" id="1485" name="nombre" onChange={CargarNombre} value={Nombre} placeholder="ingrese el nombre" required={true} />
                </div>

                <div className={estilo.entrada}>
                <label htmlFor="5698">Apellido:</label>
                <input type="text" id="5698" name="apellido" onChange={CargarApellido} value={Apellido} placeholder="ingrese el apellido" required={true}/>
                </div>

                <div className={estilo.entrada}>
                <label htmlfor="4455">Documento:</label>
                <input type="text" id="4455" name="documento" onChange={CargarDocumento} value={Documento} placeholder="ingrese el documento" required={true}/>
                </div>
               
               <div className={estilo.entrada}>
               <label>Provincia:</label>
               <input type="text" id="1122" name="provincia" onChange={CargarProvincia}  value={Provincia} placeholder="ingrese su provincia" required={true}/>
               </div>

             <div className={estilo.aceptar}>
             <button className={estilo.boton} type="submit">Aceptar</button>
             </div>

             <Link to="/" className={estilo.salirFormulario}> salir del formulario</Link>

               </form>


           

               </div>
                        
               


       </>
    
    )


}




export default FormularioNuevo;