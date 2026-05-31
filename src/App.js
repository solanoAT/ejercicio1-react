
import './App.css';
import Formulario from './Componentes/Formulario';
import { Route } from 'react-router-dom';
import PaginaInicio from './Componentes/PaginaInicio';
import estilo from "../src/Estilos/app.module.css";
import MostrarPersonas from './Componentes/MostrarPersonas';
import Calculadora from './Componentes/Calculadora';
import Arreglos from './Componentes/Arreglos';
import FormularioNuevo from './Componentes/FormularioNuevo';
import Formulario123 from './Componentes/Formulario123';
import Calculadora2 from './Componentes/Calculadora2';
import Calculadora3 from './Componentes/Calculadora3';
import Formulario1 from './Componentes/Formulario1';
import Formulario2 from './Componentes/Formulario2';
import Formulario3 from './Componentes/Formulario3';

//###########################################    App   ################################################

function App() {
  
  return (
     
   <>
    

    <div className={estilo.fondo}>
      
      
      <Route  exact path="/">

            <PaginaInicio/>
            
      </Route>       
 

      <Route  exact path="/formulario">

              <Formulario/>
      
      </Route>


       <Route exact path="/MostrarPersonas">

        <MostrarPersonas/>
        
      </Route>


        <Route exact path="/Calculadora">

                      <Calculadora/>

        </Route>


        <Route exact path="/Arreglos">

                    <Arreglos/>

        </Route>

        <Route exact path="/FormularioNuevo">
         
                    <FormularioNuevo/>

        </Route>

<Route exact path="/Formulario123">

 <Formulario123/>

</Route>

<Route exact path="/Calculadora2">

<Calculadora2/>

</Route>


<Route exact path="/Calculadora3">

<Calculadora3/>

</Route>


<Route exact path="/Formulario1">

<Formulario1/>

</Route>


<Route exact path="/Formulario2">

<Formulario2/>

</Route>

<Route exact path="/Formulario3"> 

<Formulario3/>

</Route>

        
      
    </div>

    

    </>
    
  );
}

//#####################################################################################################

export default App;
