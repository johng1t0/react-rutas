import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function EmpleadoDetalle() {

  
  const { id } = useParams();

  const [empleado, setEmpleado] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setEmpleado(data));
  }, [id]);

  if (!empleado) return <p>Cargando...</p>;

  return (
    <div>
      <h2>{empleado.name}</h2>
      <p>Email: {empleado.email}</p>
      <p>Teléfono: {empleado.phone}</p>
      <p>Empresa: {empleado.company.name}</p>
    </div>
  );
}

export default EmpleadoDetalle;