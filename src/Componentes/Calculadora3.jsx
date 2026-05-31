
import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Estilo from "../Estilos/Calculadora3.module.css";

//###############################   Calculadora3   ###########################################

let Calculadora3=()=>{

    const[numA,setNumbA]=useState([""]);
    const[numB,setNumB]=useState([""]);
    const[resultado,setResultado]=useState([""]);
    const[mensaje,setMensaje]=useState([""]);

    let CargarA=(valorA)=>{

        setNumbA(valorA.target.value);
    }

    let CargarB=(valorB)=>{

        setNumB(valorB.target.value);
    }



    let Sumar=()=>{

        setResultado(parseFloat(numA)+parseFloat(numB));
        setMensaje("Se realizó la suma");
    }

    let Restar=()=>{

        setResultado(numA-numB);
        setMensaje("Se realizó la resta");
    }

    let Multiplicar=()=>{

        setResultado(numA*numB);
        setMensaje("Se realizó la multiplicación");

    }

    let Dividir=()=>{

        if(numB<=0){

            setMensaje("No ingrese cero en B");
            setResultado(undefined);

        }

        else{

            setResultado(numA/numB);
            setMensaje("Se realizó la divición");

        }
            }




        let Formulario=(eventoFormulario)=>{

              eventoFormulario.preventDefault();

        }


        


        return(

            <>

                <div className={Estilo.pagina}>



                <form onSubmit={Formulario} className={Estilo.formulario}>

                     <div className={Estilo.entrada}>
                           <label htmlFor="valorA">A:</label>
                           <input type="text" id="valorA" name="A" onChange={CargarA} value={numA} required={true} placeholder="ingrese el valor de A" />
                     </div>


                     <div className={Estilo.entrada}>
                           <label htmlFor="numeroB">B:</label>
                           <input type="text" id="numeroB" name="B" onChange={CargarB} value={numB} required={true} placeholder="ingrese el valor de B"/>
                     </div>

                     
                     <div>
                           <button onClick={Sumar}> S U M A R </button>
                     </div>

                     <div>
                            <button onClick={Restar}> R E S T A R </button>
                     </div>

                     <div>
                        <button onClick={Multiplicar}> M U L T I P L I C A R </button>
                     </div>

                     <div>
                        <button onClick={Dividir}> D I V I D I R </button>
                     </div>


                     <div>
                        <button type="submit"> R E I N I C I A R </button>
                     </div>

                </form>


                <div className={Estilo.mostrar} > 
                    <h2> Resultado: {resultado} </h2>
                    <p>{mensaje}</p>
                </div>
            


            <div className={Estilo.volver}>
                 <Link to="/" className={Estilo.salir}>Ir al inicio</Link>
            </div>




            </div>
            
            </>

        )

}

//##############################################################################################

export default Calculadora3;