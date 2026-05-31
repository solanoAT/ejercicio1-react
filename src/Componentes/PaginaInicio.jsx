
import React from "react";
import { Link } from "react-router-dom";
import imagen from "../Imagenes/tortugas.module.jpg";
import estilo from "../Estilos/PaginaInicio.module.css";

//##################################    Página de Inicio    ########################################

const PaginaInicio=()=>{

    return (
  
           <>
            <div className={estilo.fondo}>

              <h1 className={estilo.titulo}>  Página de Inicio </h1> 
              <img className={estilo.imagen} src={imagen} alt="tortugas ninjas" title="Tortugas Ninjas"/>

              <div className={estilo.divDelLink}>
              <Link className={estilo.Link} to="/formulario" > ir al formulario </Link> <br/>
              </div>

              <div className={estilo.divDelLink}>
              <Link  className={estilo.Link} to="/MostrarPersonas"> Mostrar Personas </Link> <br/>
              </div>

              <div className={estilo.divDelLink}>
              <Link className={estilo.Link} to="/Calculadora"> Calculadora </Link> <br/>
              </div>

              <div className={estilo.divDelLink}>
              <Link className={estilo.Link} to="/Arreglos"> Arreglos </Link> <br/>
              </div>

              <div className={estilo.divDelLink}>
              <Link className={estilo.Link} to="/FormularioNuevo">Formulario Nuevo </Link> <br/> 
              </div>

              <div className={estilo.divDelLink}>
              <Link className={estilo.Link} to="/Formulario123">Formulario123</Link> <br/>
              </div>

               <div className={estilo.divDelLink}>
              <Link className={estilo.Link} to="/Calculadora2">Calculadora2</Link> <br/>
              </div>

              <div className={estilo.divDelLink}>
              <Link className={estilo.Link} to="/Calculadora3">Calculadora3</Link> <br/>
              </div>

              <div className={estilo.divDelLink}>
              <Link className={estilo.Link} to="/Formulario1">Formulario1</Link> <br/>
              </div>

              <div className={estilo.divDelLink}>
              <Link className={estilo.Link} to="/Formulario2">Formulario2</Link> <br/>
              </div>

              <div className={estilo.divDelLink}>
              <Link to="/formulario3" className={estilo.Link}>Formulario 3</Link>
              </div>

              </div>
              
           </>
        
    )
}

//#############################################################################################

export default PaginaInicio;