
import React from "react";
import { useState,useEffect} from "react";
import { Link } from "react-router-dom";
import estilo from '../Estilos/Formulario2.module.css';

//###############################    Formulario2  #########################################







function Formulario2(){

const [Nombre,setNombre]=useState("sin nombre");
const [Apellido,setApellido]=useState("sin apellido");
const [Edad,setEdad]=useState("sin edad");
const [Documento,setDocumento]=useState("sin documento");
const [Nacionalidad,setNacionalidad]=useState("sin nacionalidad");
const [EstadoCivil,setEstadoCivil]=useState("sin estado civil");
const [Registrados,setRegistrados]=useState([]);
let [entero,setEntero]=useState("");
let [Numeros,setNumeros]=useState([]);
let [NumerosOrdenados,setNumerosOrdenados]=useState([]);

let [A,setA]=useState();
let [B,setB]=useState();
let [R,setR]=useState();
let [Mensaje,setMensaje]=useState("");
let [cadena,setCadena]=useState("");
let [espacios,setEspacio]=useState(0);
let [todos,setTodos]=useState(0);
let  [sinEspacio,setSinEspacios]=useState(0);
let [valor1,setValor1]=useState(0);
let [valor2,setValor2]=useState(0);
let [Dialogo,setDialogo]=useState([""]);


let [Vandera,setVandera]=useState(0);
let [Vandera1,setVandera1]=useState(0);
let [Nombresss,setNombresss]=useState("");
let [ArregloNombresss,setArregloNombresss]=useState([]);
let [Mensaje1,setMensaje1]=useState("");







let CargarNombre=(nombreIngresado)=>{

setNombre(nombreIngresado.target.value);

}

let CargarApellido=(apellidoIngresado)=>{

    setApellido(apellidoIngresado.target.value);

}

let CargarEdad=(edadIngresada)=>{

    setEdad(edadIngresada.target.value);

}

let CargarDocumento=(documentoIngresado)=>{

    setDocumento(documentoIngresado.target.value);

}

let CargarNacionalidad=(nacionalidadIngresada)=>{

    setNacionalidad(nacionalidadIngresada.target.value);

}

let CargarEstadoCivil=(estadoCivilIngresado)=>{

    setEstadoCivil(estadoCivilIngresado.target.value);
    
}


let Formulario=(eventoFormulario)=>{

    eventoFormulario.preventDefault();


    setRegistrados([...Registrados,"Nombre:"+Nombre+"-->"+"Apellido:"+Apellido+"-->"+"Documento:"+" "+Documento+"-->"+"Edad:"+" "+Edad+"-->"+"Estado Civil:"+EstadoCivil+"-->"+"Nacionalidad:"+Nacionalidad+" "]);

    setNombre("");
    setApellido("");
    setDocumento("");
    setEdad("");
    setEstadoCivil("");
    setNacionalidad("");
    
    

}


let CargarNumero=(numero)=>{

 setEntero(numero.target.value);


}


let Formulario1=(eventoFormulario)=>{

        eventoFormulario.preventDefault();

        setNumeros([...Numeros,entero]);
        setEntero("");

       
console.log(Numeros);
console.log("Formulario1");

 
}


let Ordenar=()=>{

    setNumerosOrdenados(OrdenarCadena(Numeros));
    console.log(NumerosOrdenados);
 
 

 
}

let OrdenarCadena=(Numeros)=>{


    let aux2=[...Numeros];
    let i=0;
    let j=i+1;
    let aux1=0;

              while(i<=aux2.length){

                 while(j<=aux2.length){

                      if(parseFloat(aux2[j])<parseFloat(aux2[i])){
                       
                            aux1=aux2[j];
                            aux2[j]=aux2[i];
                            aux2[i]=aux1;
                            j=j+1;
                        
                      }
                      else{
                       j=j+1;
                    }

                 }
                i=i+1;
                j=i+1;

              }

            console.log(aux2);
             return (aux2);
             

}




let NumeroA=(AA)=>{

    setA(AA.target.value);
}

let NumeroB=(BB)=>{

    setB(BB.target.value);
}

let SUMAR=()=>{

    setR(parseFloat(A)+parseFloat(B));
    setMensaje("");
}

let RESTAR=()=>{

    setR(A-B);
    setMensaje("");
}

let MULTIPLICAR=()=>{

    setR(A*B);
    setMensaje("");
}

let DIVIDIR=()=>{

    if(B==0){
        setMensaje("El valor en B no debe ser CERO para poder hacer la divición");
        setR(NaN);
    }
    else{
        setR(A/B);
        setMensaje("");
    }
}




let CADENA=(cadenaIngresada)=>{


   setCadena(cadenaIngresada.target.value);
}




let ESPACIOS=()=>{
    setEspacio(TodosLosEspacios(cadena));
}

const TodosLosEspacios=(cadena)=>{

 let i=0;
 let esp=0;
 
                while(i<cadena.length){

                    if(cadena[i]===" "){

                        esp=esp+1;
                        i=i+1;
                    }
                    else{
                        i=i+1;
                    }
                }
                return esp;
}

let TODOS=()=>{

setTodos(cadena.length);
}

let SINESPACIOS=()=>{

    setSinEspacios(cadena.length-espacios);
}

let Borrar=()=>{
    setCadena("");
    setTodos(0);
    setEspacio(0);
    setSinEspacios(0);
}



let CambiarValor1=()=>{

     
     setValor1(valor1+1);
    
}


useEffect(()=>{

    setValor2(valor2+5);



    if(valor2===10){
        setDialogo("nos acercamos al");
    }
    if(valor2===105){

        setDialogo("frio asqueroooosooooo!!!");
    }
    if(valor2>130){
        setDialogo("abrigate si no te querés enfermar");
    }


},[valor1]);


let CargarNombresss=(N)=>{

    setNombresss(N.target.value);

}

let CargarArregloNombresss=()=>{


     setArregloNombresss([...ArregloNombresss,Nombresss]);
     setNombresss("");
     setVandera(Vandera+1);
     setMensaje1("Agregue 10 nombres");
     if(Vandera>=9){
        setVandera1(1);
        setVandera(0);
          
     }
     if(Vandera===0){
        setMensaje1("Agregue 10 nombres");
        setVandera1(0);
        
     }

}

useEffect(()=>{


       
 

       if(Vandera1!==0){

         setMensaje1("Los 10 Nombres fueron ingresados");
         
         
       }
       
       

     
},[Vandera1])






//#################################################### R E T U R N ###########################

return(
    <>

     <div className={estilo.fondo}>

        <form onSubmit={Formulario} className={estilo.formulario}>
     
             <h1> Registre un Usuario </h1>

             <div className={estilo.entrada} >
                 <label htmlFor="n">Nombre:</label>
                 <input type="text" id="n" name="nombre" required={true}  onChange={CargarNombre} value={Nombre} />
             </div>


             <div className={estilo.entrada} >
                 <label htmlFor="A">Apellido:</label>
                 <input type="text" id="A" name="apellido" required={true} onChange={CargarApellido} value={Apellido}/>
             </div>

             <div className={estilo.entrada}>
                 <label htmlFor="E">Edad:</label>
                 <input type="text" id="E" name="edad" required={true} onChange={CargarEdad} value={Edad}/>
             </div>

             <div  className={estilo.entrada} >
                 <label htmlFor="D">Documento:</label>
                 <input type="text" id="D" name="documento" required={true} onChange={CargarDocumento} value={Documento}   />
             </div>

             <div className={estilo.entrada} >
                 <label htmlFor="N">Nacionalidad:</label>
                 <input type="text" id="N" name="nacionalidad" required={true} onChange={CargarNacionalidad} value={Nacionalidad} />
             </div>

             <div   className={estilo.entrada} >
                 <label htmlFor="EC">Estado Civil:</label>
                 <input type="text" id="EC" name="estado civil" required={true} onChange={CargarEstadoCivil} value={EstadoCivil}  />
             </div>


            <div  className={estilo.enviar}              >
                 <button type="submit"> Enviar </button>

            </div>


        </form>

     
       <div className={estilo.registrados}>
                    <h1>Usuarios Registrados</h1>
                    
                     <ul>
                            
                           {
                            
                           Registrados.map((CopiaDeRegistrados,i)=>(

                               <li type="A" key={i} className={estilo.li}> {CopiaDeRegistrados}</li>)
                            )
                           }


                     </ul>

       </div>

  
             <div  className={estilo.formulario1}>
                        

                     <form onSubmit={Formulario1}>
                            
                              <h1>Ingrese un arreglo de números</h1>

                            <div>
                              <label htmlFor="123">Ingrese un Número:</label>
                              <input type="number" id="123" name="numero" required={true} onChange={CargarNumero}  value={entero}  />
                            </div>

                            <div>
                                <button type="submit">Agregar número</button>
                            </div>


                     </form>

                     <h2>Arreglo generado:</h2>
                     {Numeros.map((copiaNumeros,index)=>(

                        <h2  key={index}>   {copiaNumeros}  </h2>)
                     )}


                     <h2>Arreglo Ordenado</h2>
                     <button  onClick={Ordenar}>Ordenar</button>

                    {
                            
                           NumerosOrdenados.map((CopiaNumerosOrdenados,index)=>(

                               <li type="A" key={index} className={estilo.li}> {CopiaNumerosOrdenados}</li>)
                            )
                           }
                    

                    
             </div>


             <div className={estilo.calculadora}>
                           <h1>Calculadora</h1>


                           <div>
                           <label  htmlFor="123">Ingrese el número A:</label>
                           <input  type="number" id="123" name="numero"  required={true} onChange={NumeroA} value={A}     />
                           </div>


                           <div>
                           <label htmlFor="sss">Ingrese el número B:</label>
                           <input  type="number" id="sss" name="numero2" required={true} onChange={NumeroB} value={B} />
                           </div>

                           <div className={estilo.Resultado1}>
                           <label className={estilo.Resultado}>Resultado:{R}</label> <br/>
                           <h2 className={estilo.mensaje}>{Mensaje}</h2>
                           </div>


                           <div>
                            <button onClick={SUMAR}>+</button>
                           </div>

                           <div>
                            <button onClick={RESTAR}>-</button>
                           </div>

                           <div>
                            <button onClick={MULTIPLICAR}>*</button>
                           </div>

                           <div>
                            <button  onClick={DIVIDIR}>/</button>
                           </div>

             </div>


             <div className={estilo.caracteres}>
                  <h1>Contador de caracteres</h1>
              

               
                <label htmlFor="cadena">Ingrese una Cadena</label> <br/>
                <input type="text" id="cadena" name="cadenita" required={true} onChange={CADENA} value={cadena}/>   <br/> <br/>   
                
                            
               


               <button onClick={TODOS}>Todos los caracteres incluido el espacio</button> <br/>
               <h2>{todos}</h2> <br/>
               <button  onClick={ESPACIOS}>Todos los espacios</button> <br/>
               <h2>{espacios}</h2> <br/>
               <button onClick={SINESPACIOS}>Todos los caracteres sin el espacio</button> <br/>
               <h2>{sinEspacio}</h2> <br/>
               <button onClick={Borrar}>Borrar Cadena</button>

                
                


             </div>


             <div className={estilo.contador}>

          <button  className={estilo.presionar} onClick={CambiarValor1}>presionar</button>
                 
                <h1>valor2:{valor2}, valor1:{valor1}</h1>
                <h1>{Dialogo}</h1>

             </div>


       <div className={estilo.useeffect}>
                     <h1> Prácitca de UseEffect </h1>

                     <label htmlFor="fff">Ingrese un Nombre:</label>
                     <input  type="text" id="fff" name="nombre" placeholder="-------------rellenar--------------" required={true} onChange={CargarNombresss} value={Nombresss}/> <br/>
                     <button  className={estilo.agregarNombre}  onClick={CargarArregloNombresss}>Agregar Nombre</button><br/>
                     <h2>Cantidad de Nombres ingresados:{Vandera}</h2><br/>
                     {
                           ArregloNombresss.map((CopiaArregloNombres,index)=>(

                               <li type="1" key={index} className={estilo.li}> {CopiaArregloNombres}</li>)
                            )
                           } <br/>
                     <h2>{Mensaje1}</h2>

       </div>



        <div className={estilo.inicio} >
            <Link to="/" className={estilo.link}>Página de Inicio</Link>
        </div>
    
    
     </div>
    
    </>
)





}

//############################################################################################

export default Formulario2;