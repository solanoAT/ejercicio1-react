
import React,{useState,useEffect} from "react";
import { Link } from "react-router-dom";
import estilo from "../Estilos/Arreglos.module.css";

//####################################     Arreglos     ##########################################

let x=-1;

const Arreglos=()=>{

const [entero,setEntero]=useState(0);    
const [Enteros,setEnteros]=useState([]);

const [nombre,setNombre]=useState("");
const [Nombres,setNombres]=useState([]);

const [cadena,setCadena]=useState("");
const [cadenas,setCadenas]=useState([]);
const [caracteres,setCaracteres]=useState();







const AgregarNombre=(nuevoNombre)=>{
    
     setNombre(nuevoNombre.target.value);
}

const AgregarNumero=(nuevoEntero)=>{ 
     
     setEntero(nuevoEntero.target.value); 
}


const eventoFormulario=(evento)=>{
  
     evento.preventDefault();
     setEnteros([...Enteros,entero+" "]);
     setNombres([...Nombres,nombre+" "]);
     

}

const Mostrar=(Enteros12)=>{

 let i=0;
 
             while(i<=Enteros12.length){

               console.log(Enteros12[i]);
          
               i=i+1;

             }

}

Mostrar(Enteros);
Mostrar(Nombres);


const OrdenarEnteros=(Enteros22)=>{

let Enteros55=[...Enteros22];    
let i=0;
let j=i+1;
let aux;

          while(i<=Enteros55.length){
                 
                while(j<=Enteros55.length){
                     
                     if(Enteros55[i]<Enteros55[j]){

                         aux=Enteros55[j];
                         Enteros55[j]=Enteros55[i];
                         Enteros55[i]=aux;
                         j=j+1;
                     }
                     else{
                         j=j+1;
                     }
                    
                }
                i=i+1;
                j=i+1;
          }

             for(let t=0; t<=Enteros55.length;t++){
                 
                
                console.log(Enteros55[t]);

             }

             return(Enteros55);

             
              
}


const aaa=[2,22,55,18,33,100,123,3,88,200000,256,4,125,125,95,96,94,-2,0];
const bbb=["Solano ","Agustina ","Ramon ","Felipe ","Mariano ","Ernan ","Zamuela ","Tomás ","Belén ","Gabriel ","Willo "]




useEffect(()=>{

   x=x+1 
   

},[Enteros]);


const NuevaCadena=(nuevaCadena)=>{

     setCadena(nuevaCadena.target.value);
}

const EventoFormulario=(evento)=>{

             evento.preventDefault();

            setCadenas([...cadenas,cadena+" "]);
            setCaracteres(ContarCaracteres(cadena));  
            
            
}

 const ContarCaracteres=(cadena)=>{

    let caracteres=0;
    let i=0;
    
                     while(i<cadena.length){

                              if(cadena[i]===" "){
                                  i=i+1;
                              }
                              else{
                                   caracteres=caracteres+1;
                                   i=i+1;
                              }

                     }
                    
                     return(caracteres);
 }    



//##############################################################################################

    return(

         <>

<div className={estilo.fondo}>
    

                                             {/* Primer Formulario */}

     <div className={estilo.fondoArreglos}>

       <h1> soy Arreglos </h1>

      <form onSubmit={eventoFormulario}>

                 <div>
                 <label htmlFor="nombres123">Ingrese un nombre:</label>
                 <input type="text" id="nombres123" name="nombres" onChange={AgregarNombre} value={nombre}/> 
                 </div>


                  <div>
                  <label htmlFor="3344">Ingrese un numero:</label>
                  <input type="number" id="3344" name="3344" onChange={AgregarNumero} value={entero}/>
                  </div>

                  <button className={estilo.boton} type="submit">Enviar Datos</button>

       </form>     


        <h1> Nombres: {Nombres} </h1>
        <h1> Enteros: {Enteros} </h1>
        <h1> Números desordenados: {aaa}</h1>
        <h1> Números ordenados: {OrdenarEnteros(aaa)}</h1>
        <h1> Nombres desordenados: {bbb}</h1>
        <h1> Nombres Ordenados: {OrdenarEnteros(bbb)}</h1>
       
        <h1>{x} a</h1>

 </div>    



                                    {/* Segundo Formulario */}
                                    
                                    

    <div className={estilo.fondoArreglos}>
           
              <h1> Contador de caracteres sin contar el caracter espacio </h1>

              <form onSubmit={EventoFormulario}>
 
                         <div>
                         <label htmlFor="123456">Cadena Nueva:</label>
                         <input type="text" id="123456" name="123456" onChange={NuevaCadena} value={cadena}/>
                         </div>

                          <button className={estilo.boton} type="submit">Agregar Cadena</button>
                          <br/>

              </form>

              <h1> Cadenas: {cadenas}</h1>
              <h2> Cantidad de caracteres de la cadena: {caracteres} </h2> 
              <h2> Longitud de la cadena: {cadena.length} </h2>
              <h2> Cantidad de espacio : {cadena.length-caracteres} </h2>
          
     </div>  

      <Link  className={estilo.Link} to="/"> ir a Inicio </Link>

</div>

      </>

    )
}

//##################################################################################################

export default Arreglos;