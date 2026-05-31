
import React from "react";
import {Link} from "react-router-dom";
import {useState ,useEffect} from "react";
import estilo from "../Estilos/Formulario.module.css";

//##########################################    Formulario    ##########################################

let variable="cambiá el apellido o apretá en +";

const Formulario=()=>{

    const [nombre,setNombre]= useState("");
    const [apellido,setApellido]= useState("");
    const [dni,setDni]= useState("34 067 627");
    const [telefono,setTelefono]= useState("153 01 62 60");
    const [datos,setDatos]=useState(null);
    const [A,setA]=useState(0);
    const [B,setB]=useState(3);
    
  

const CambiarNombre=(nuevoNombre)=>{

       setNombre(nuevoNombre.target.value);

  }

const CambiarApellido=(nuevoApellido)=>{

    setApellido(nuevoApellido.target.value);
  }

const CambiarDni=(nuevoDni)=>{
  
     setDni(nuevoDni.target.value);

  }

const CambiarTelefono=(nuevoTelefono)=>{

    setTelefono(nuevoTelefono.target.value);
   }

const FuncionFormulario=(evento)=>{

      evento.preventDefault();
     
  }

  

  useEffect(()=>{

      variable="el apellido se cambió o apretaste + ";
      console.log(variable);
     
    },[apellido,A]);

   
   

   /*
    const LlamadaAppi= async ()=>{
    
    const respuesta= await fetch("https://www.youtube.com");
    const resultado= await respuesta.json();

    console.log(respuesta);
    console.log(resultado);

    setDatos(resultado);

    }
   
   useEffect(()=>{

   LlamadaAppi();

  },[nombre]);

*/

 const Sumar=()=>{
   
   setA(A+1);


 }
 const Restar=()=>{
  
  setA(A-1);
  
 }


//###################################################################################################

    return(

           <>
           <div className={estilo.fondo}>

                 <form className={estilo.formulario} onSubmit={FuncionFormulario}>
                         
                         <h1> Cargá tus datos personales </h1>

                         <div className={estilo.entradaNombre}>
                         <label htmlFor="nombre12">Nombre:</label>
                         <input type="text" id="nombre12" name="nombre" onChange={CambiarNombre}  value={nombre} placeholder="ingrese su nombre" required={true}/>
                         </div>

                         <div className={estilo.entradaApellido}> 
                         <label htmlFor="apellido123">Apellido:</label>
                         <input  type="text" id="apellido123" name="apellido" onChange={CambiarApellido} value={apellido} placeholder="ingrese su apellido" required={true}/>
                         </div>

                         <div className={estilo.entradaDNI}>
                         <label  htmlFor="dni123">DNI:</label>
                         <input  type="text" id="dni123" name="dni" onChange={CambiarDni} value={dni} placeholder="ingrese su DNI" required={true}/>
                         </div>

                         <div className={estilo.entradaTelefono}>
                         <label htmlFor="telefono123">Teléfono:</label>
                         <input type="text" id="telefono123" onChange={CambiarTelefono} value={telefono} placeholder="ingrese su teléfono" required={true}/>
                         </div>

                         <button type="submit" className={estilo.aceptar}> Aceptar </button>
                         <br/>

                         <button  className={estilo.botonsumar} onClick={Sumar}> + </button>
                         <button className={estilo.botonrestar} onClick={Restar}> - </button>
                         <p className={estilo.cajita}>{A}</p>

                        <h2>{variable}</h2>
     
                         <Link to="/" className={estilo.salirFormulario}> salir del formulario </Link>

                         <p>{datos}</p>
                         
                         <pre> {JSON.stringify(datos)} </pre>

                  </form>
                
           </div>
           </>
    )


}

//##################################################################################################

export default Formulario;