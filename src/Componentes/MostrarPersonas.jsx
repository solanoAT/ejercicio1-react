
import React,{useState,useEffect} from "react";
import { Link } from "react-router-dom";
import estilo from "../Estilos/MostrarPersonas.module.css";

//################################     Mostrar Personas    ##########################################

const MostrarPersonas=()=>{

 let [nombre,setNombre]= useState("");
 let [apellido,setApellido]= useState("");
 let [edad,setEdad]=useState("");
 let [Nombres,setNombres]=useState([]);
 let [Apellidos,setApellidos]=useState([]);
 let [Edades,setEdades]=useState([]);
 let [Personas,setPersonas]=useState([]);
 


    let NuevoNombre=(nombrePersona)=>{

          setNombre(nombrePersona.target.value);

    }

    let NuevoApellido=(apellidoPersona)=>{

        setApellido(apellidoPersona.target.value);
        
  }

  let NuevoEdad=(edadPersona)=>{

    setEdad(edadPersona.target.value);
    
}

 let AgregarPersona=(eventoformulario)=>{

       eventoformulario.preventDefault();

      let nuevaPersona=[nombre,apellido,edad];
      let nuevoNombre=nombre;
      let nuevoApellido=apellido;
      let nuevoEdad=edad;

      setPersonas([...Personas,nuevaPersona]);
      setNombres([...Nombres,nuevoNombre]);
      setApellidos([...Apellidos,nuevoApellido]);
      setEdades([...Edades,nuevoEdad]);

      setNombre=(" ");
      setApellido=(" ");
      setEdad=("");
 }
    
 //###################################################################################################
   
   return(

             <>
             
              <div className={estilo.fondo}>

               <h1> soy mostrar personas </h1>
               
                <form onSubmit={AgregarPersona} > 
                     
                        <div>
                        <label htmlFor="nombre">Nombre:</label>
                        <input type="text" id="nombre" name="nombre" onChange={NuevoNombre} value={nombre} />
                        </div>
                         
                        <div>
                        <label  htmlFor="apellido"> Apellido:</label>
                        <input type="text" id="apellido" name="apellido" onChange={NuevoApellido}  value={apellido}/>                        
                        </div>

                        <div className={estilo.edad}>
                        <label  htmlFor="edad"> Edad:</label>
                        <input type="text" id="edad" name="edad" onChange={NuevoEdad} value={edad}/>                    
                        </div>

                        <button type="submit"> Agregar persona </button>
                        <br/>

                </form>

                   <div>
                         <h2> Lista de Personas </h2>

                      <ol type="1">  
                         <li> {Nombres[0]} </li>
                         <li> {Nombres[1]} </li>
                         <li> {Nombres[2]}</li>
                         <li> {Nombres[3]}</li>
                         <li> {Nombres[4]}</li>
                         <li> {Nombres[5]}</li>
                         <li> {Nombres[6]}  </li>
                         <li> {Nombres[7]}</li>

                         <li> {Apellidos[0]}</li>
                         <li> {Apellidos[1]}</li>
                         <li> {Apellidos[2]}</li>
                         <li> {Apellidos[3]}</li>
                         <li> {Apellidos[4]}</li>
                         <li> {Apellidos[5]}</li>
                         <li> {Apellidos[7]}</li>

                         <li> {Edades[0]}</li>
                         <li> {Edades[1]}</li>
                         <li> {Edades[2]}</li>
                         <li> {Edades[3]}</li>
                         <li> {Edades[4]}</li>
                         <li> {Edades[5]}</li>
                         <li> {Edades[6]}</li>
                         <li> {Edades[7]}</li>

                         <li>  {Personas[0]}</li>
                         <li>  {Personas[1]}</li>
                         <li>  {Personas[2]}</li>
                         <li>  {Personas[3]}</li>
                         <li>  {Personas[4]}</li>
                         <li>  {Personas[5]}</li>
                         <li>  {Personas[6]}</li>
                         <li>  {Personas[7]}</li>
                          
                          <li> {Nombres[0]} {Apellidos[0]} {Edades[0]}</li>
                          <li> {Nombres[1]} {Apellidos[1]} {Edades[1]}</li>
                          <li> {Nombres[2]} {Apellidos[2]} {Edades[2]}</li>
                          <li> {Nombres[3]} {Apellidos[3]} {Edades[3]}</li>
                          <li> {Nombres[4]} {Apellidos[4]} {Edades[4]}</li>
                          <li> {Nombres[5]} {Apellidos[5]} {Edades[5]}</li>
                          <li> {Nombres[6]} {Apellidos[6]} {Edades[6]}</li>
                          <li> {Nombres[7]} {Apellidos[7]} {Edades[7]}</li>
                         </ol>    

                        <h1> { Nombres.map(nombre1=>{ 
                       
                  
                               return(nombre1+" ") })} 
                         
                         </h1>

                         <h1> 

                                { Apellidos.map((apellido1)=>{

                                   return(apellido1+" ")

                                })}

                         </h1>

                         <h1>

                             {Edades.map((edad1)=>{
 
                                   return(edad1+" ")

                             })}

                         </h1>
                         
                  </div>

                <Link className={estilo.Link} to="/"> ir a inicio </Link>

                </div>
             </>

    )
}

//###################################################################################################

export default MostrarPersonas;
