import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function QuienesSomos() {

 
  const [empleados, setEmpleados] = useState([]);

  
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json()) 
      .then(data => setEmpleados(data)); 
  }, []);

  return (
    <div>
      <h2>Lista de empleados 👨‍💻</h2>

      {empleados.map(emp => (
        <p key={emp.id}>
          <Link to={`/empleado/${emp.id}`}>
            {emp.name}
          </Link>
        </p>
      ))}

    </div>
  );
}

export default QuienesSomos;