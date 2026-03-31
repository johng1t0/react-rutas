function Mensaje({ usuario }) {
  return (
    <div>
      <h2>Mensaje</h2>
      <p>Nombre: {usuario.nombre}</p>
      <p>Edad: {usuario.edad}</p>
    </div>
  );
}

export default Mensaje;