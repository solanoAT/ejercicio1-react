
import React, { useEffect, useState } from "react";
import { useDataContext } from "../contexts/AuthContext";
import "../styles/estilos/prendas.css";

//######################################   Prendas    #################################################

function Prendas(props) {

  const { contextData } = useDataContext();
  const [items, setItems] = useState([]);
  const [selectedQuantities, setSelectedQuantities] = useState({});
  const [selectedItems, setSelectedItems] = useState({});

  useEffect(() =>{ fetch(`http://localhost:3005/api/getItems/${contextData.customer.lead_id}`,{method: "GET",credentials: "include",headers: {"Content-Type": "application/json"}})
                    
                    .then((response) =>{ return(response.json()) })
                               
                    .then((data) => {
                    console.log("Respuesta del servidor:", data.productModels);
                    const initialSelectedItems = {};

                    data.productModels.forEach((item, index) => {
                    initialSelectedItems[index] = false;
                    });

                    setSelectedItems(initialSelectedItems);
                    setItems(data.productModels);})
                    .catch(() => {
                      console.log("Error en la solicitud de items");
                    }); 
                  }, [contextData.customer.lead_id]);

    const handleQuantityChange = (index, event) => {

    const newQuantities = { ...selectedQuantities };
    newQuantities[index] = event.target.value;
    setSelectedQuantities(newQuantities);
    
  };

    const handleCheckboxChange = (index) => {
    const newSelectedItems = { ...selectedItems };
    newSelectedItems[index] = !newSelectedItems[index];
    setSelectedItems(newSelectedItems);
  };

  const handleNextButtonClick = () => {
    console.log("Siguiente clickeado. Cantidades seleccionadas:", selectedQuantities);
    console.log("Ítems seleccionados:", selectedItems);
  };

  return (
    <div className="container mt-5 d-flex flex-column">
      <h1 className="display-4 mb-4 titulo">¿Cuántas <span style={{ color: "#d54ab7" }}>prendas</span> deseas comprar?</h1>
      <h6 className="text-muted mb-4">En caso que no quieras, déjalo en cero.</h6>
      <div className="row justify-content-between">
        {Array.isArray(items) &&
          items.map((item, index) => {
            // Lista de elementos a ocultar
            const itemsToHide = ['Bandera', 'Rifas (10 x pax)', 'Producto personalizado'];

            // Verificar si el nombre del artículo está en la lista de elementos a ocultar
            if (!itemsToHide.includes(item.name)) {
              return (
                <div key={index} className="col-md-12 mb-4">
                  <div className="card">
                    <div className="card-body d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-center">
                        <input
                          type="checkbox"
                          id={`checkbox-item-${index}`}
                          className={`item-checkbox ${selectedItems[index] ? 'selected' : ''}`}
                          checked={selectedItems[index] || false}
                          onChange={() => handleCheckboxChange(index)}
                        />
                        <h5 className="card-title ml-3">{item.name}</h5>
                      </div>
                      <div className="quantity-container">
                        <label htmlFor={`checkbox-quantity-${index}`} className="quantity-label">
                          <select
                            value={selectedQuantities[index] || "0"}
                            onChange={(event) => handleQuantityChange(index, event)}
                            className="quantity-select checkbox"
                          >
                            <option value="0">0</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            // No renderizar el elemento si está en la lista de elementos a ocultar
            return null;
          })}
      </div>
      <div className="d-flex justify-content-between align-items-center">
        <span className="gray-background">
          Es importante que nos digas la cantidad que deseas para calcular el importe a abonar.
        </span>
        <button className="btn btn-primary mr-3 buton" onClick={handleNextButtonClick}>
          Siguiente
        </button>
      </div>
    </div>
  );
}

export default Prendas;
