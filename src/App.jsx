import { HashRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Inicio from "./pages/Inicio";
import QuienesSomos from "./pages/QuienesSomos";
import EmpleadoDetalle from "./pages/EmpleadoDetalle";
import Mensaje from "./pages/Mensaje";

function App() {
  const usuario = {
    nombre: "John",
    edad: 19
  };

  return (
    <HashRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/quienes-somos" element={<QuienesSomos />} />
        <Route path="/empleado/:id" element={<EmpleadoDetalle />} />
        <Route path="/mensaje" element={<Mensaje usuario={usuario} />} />
      </Routes>
    </HashRouter>
  );
}

export default App;