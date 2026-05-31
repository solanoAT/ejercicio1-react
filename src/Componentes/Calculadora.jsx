
import React,{useState,useEffect} from "react";
import { Link } from "react-router-dom";
import estilo from "../Estilos/Calculadora.module.css";

//#####################################     Calculadora    #########################################

const Calculadora=(propiedades)=>{

    
    const [resultado,setResultado]= useState(0);
    const [numeroA,setA]=useState(0);
    const [numeroB,setB]=useState(0);
    const [variable,setvariable]=useState(0);
    const [mensaje,setMensaje]=useState("");


    const [cero,setCero]=useState(0);




   const funcionA=(valor)=>{
  
       setA(valor.target.value);

   }

   const funcionB=(valor)=>{
  
    setB(valor.target.value);

}


    const funcionSumar=()=>{

      
         
       setResultado(parseFloat(numeroA)+parseFloat(numeroB));
       


    }

    const funcionRestar=()=>{

          setResultado(parseFloat(numeroA)-parseFloat(numeroB));

    }

    const funcionMultiplicar=()=>{

         setResultado(parseFloat(numeroA)*parseFloat(numeroB));

    }

    const funcionDividir=()=>{

        if(numeroB<=0){

            setMensaje("ingrese un valor mayor que 0 en Numero B cuándo divida");
            setResultado(null);
            
        }

        else{

        setResultado(parseFloat(numeroA)/parseFloat(numeroB));
        setMensaje("valor en Numero B correcto");

    }


    }

    


    return(

             <>

<div className={estilo.fondo}>

             <div className={estilo.fondoCalculadora1}>
             
              <h1> Soy Calculadora 1 </h1>
             
             <div>
 
                       <div>
                       <label htmlFor="numeroA" >Numero A:</label>
                       <input className={estilo.cajita} type="number" id="numeroA" name="numeroA"  onChange={funcionA} value={numeroA}/>
                       </div>
                       <br/>
                       
                       <div>
                       <label htmlFor="numeroB" >Numero B:</label>
                       <input className={estilo.cajita} type="number" id="numeroB" name="numeroB"  onChange={funcionB} value={numeroB}/> 
                       </div>
                       <br/>

                       <button className={estilo.cajita1} onClick={funcionSumar}>+</button>
                       <br/>  
                       
                       

                       <button className={estilo.cajita1} onClick={funcionRestar}>-</button>
                       <br/>

                       <button className={estilo.cajita1} onClick={funcionMultiplicar}>*</button>
                       <br/>

                       <button className={estilo.cajita1} onClick={funcionDividir}>/</button>
                       <br/>

                       <h2>{mensaje}</h2>

                       <h1>{resultado} </h1>


             </div>
                     
         </div>



         <div className= {estilo.fondoCalculadora2}>

                   <h1> Soy Calculadora 2</h1>

                 <button>0</button>
                 <button>1</button>
                 <button>2</button>
                 <button>3</button>
                 <button>4</button>
                 <button>5</button>
                 <button>6</button>
                 <button>7</button>
                 <button>8</button>
                 <button>9</button>
                 <br/>



        </div> 

              <Link className={estilo.Link} to="/"> ir a inicio </Link>


</div>

             </>


    )

}

//#############################################################################################

export default Calculadora;
