import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <Link to="/">Inicio</Link> |{" "}
      <Link to="/quienes-somos">Quiénes somos</Link> |{" "}
      <Link to="/mensaje">Mensaje</Link>
    </div>
  );
}

export default Navbar;