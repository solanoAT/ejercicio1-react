
import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import estilo from "../Estilos/Calculadora2.module.css";

//#########################################   Calculadora2  ###############################

function Calculadora2(){


    const [A,setA]=useState("");
    const [B,setB]=useState("");
    const [R,setR]=useState("");
    const [Resultado,setResultado]=useState("");
    const [Mensaje,setMensaje]=useState("");
    const [Mensaje1,setMensaje1]=useState("");
    const [Mensaje2,setMensaje2]=useState("");


    let CargarA=(valorA)=>{

        setA(valorA.target.value);
    }

    function CargarB(valorB){

        setB(valorB.target.value);

    }

    let Sumar=()=>{

        setR(parseFloat(A)+parseFloat(B));
        setMensaje("luz verde");
    }
    
    let Restar=()=>{

        setR(A-B);
        setMensaje("luz amarilla")
    }

    let Multiplicar=()=>{

        setR(A*B);
        setMensaje("luz azul");
    }

    function Dividir(){

        if(B<=0){

            setMensaje("Ingrese un número mayor que cero para poder dividir");
            setR(undefined);
            

        }

        else{
            
            setMensaje("nada");
            setR(A/B);
        }
    }

    let Mostrar=(eventoFormulario)=>{

        eventoFormulario.preventDefault();
       
        const resultado11=R;
         
        setResultado(resultado11);

        setMensaje1(R);
        setMensaje2(Mensaje);


    }


    return(

        <>

<div className={estilo.pagina}>

            <h1 className={estilo.titulo}> Calculadora 2 </h1>

          <form onSubmit={Mostrar} className={estilo.formulario}>
           
            <div className={estilo.entrada}>
                <label htmlFor="A">A:</label>
                <input type="text" id="A" nombre="variableA" onChange={CargarA} value={A} required={true} placeholder="ingrese el valor de A" />
            </div>


            <div className={estilo.entrada}>
                <label placeholder="B">B:</label>
                <input type="text" id="B" nombre="variableB" onChange={CargarB} value={B} required={true} placeholder="ingrese el valor de B"/>
            </div>

            <div className={estilo.operador}>
                <p>Sumar</p>
                <button onClick={Sumar}>+</button>
            </div>

            <div className={estilo.operador}>
                <p>Restar</p>
                <button onClick={Restar} >-</button>
            </div>

            <div className={estilo.operador}>
                <p>Mult</p>
                <button onClick={Multiplicar}>*</button>
            </div>

            <div className={estilo.operador}>
                <p>Dividir</p>
                <button onClick={Dividir}>/</button>
            </div>

 
            <div>
                <button type="submit">Calcular Resultado</button>
            </div>
             
          </form>


          <div className={estilo.Resultado}>

            <h2>Resultado:{Mensaje1}</h2><br/>
            <p className={estilo.texto}>{Mensaje2}</p>

          </div>


        <div className={estilo.sss}>

          <Link to="/" className={estilo.inicio}>ir a inicio</Link>

        </div>


        </div>   
        
        </>
    )
}

//#######################################################################

export default Calculadora2;