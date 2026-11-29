//como usaré páginas distintas para los dos ejercicios requiero uso de react router para la navegacion entre el ejercicio 1 y el 2
import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router-dom";
//se importa componente padre del ejercicio 1
import ListaProductos from "./components/ejercicio1/ListaProductos";
//se importa el formulario registro  para que se renderize
import Formulario from "./components/ejercicio2/Formulario";
//importa componente login
import Login from "./components/ejercicio3/Login";

function App() {


    return (

        <BrowserRouter>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container">
                    <span className="navbar-brand fw-bold fs-4 text-uppercase">EXAMEN PROGRAMACIÓN DE COMPONENTES</span>

                    <div className="navbar-nav">
                        <NavLink
                            to="/ejercicio1"
                            className={({ isActive }) => `nav-link ${isActive ? "active fw-bold" : ""}`}
                        >
                            Ejercicio 1: Lista Productos y Carrito de Compras
                        </NavLink>

                        <NavLink
                            to="/ejercicio2"
                            className={({ isActive }) => `nav-link ${isActive ? "active fw-bold" : ""}`}
                        >
                            Ejercicio 2: Formulario de Registro
                        </NavLink>

                        <NavLink
                            to="/ejercicio3"
                            className={({ isActive }) => `nav-link ${isActive ? "active fw-bold" : ""}`}
                        >
                            Ejercicio 3: Login
                        </NavLink>
                    </div>
                </div>
            </nav>


            <main className="container mt-4">
                <Routes>
                    <Route path="/" element={<Navigate to="/ejercicio1" replace />} />
                    <Route path="/ejercicio1" element={<ListaProductos />} />
                    <Route path="/ejercicio2" element={<Formulario />} />
                    <Route path="/ejercicio3" element={<Login />} />
                </Routes>
            </main>
        </BrowserRouter>
    );
}
export default App;