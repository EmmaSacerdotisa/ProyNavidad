import { BrowserRouter, Routes, Route, Links, Link } from "react-router-dom";
import './estilos.css'
import Origen from './Origen.jsx'
import Costumbres from './Costumbres.jsx'
import Comida from './Comida.jsx'
import Simbolo from './Simbolo.jsx'
import Actividades from './Actividades.jsx'
function Principal(props)
{
    return(
        <>
        <div className="padre">
            <div className="cabecera">
                <h1>MERRY CHRISTMAS</h1>
            </div>
            <div className="menu">
                <ul className="nav nav-tabs">
                    <li className="nav-item">
                        <Link className="nav-link text-white" aria-current="page" to="/">Origen</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link text-white" to="/Costumbres">Costumbres</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link text-white" to="/Comida">Comida</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link text-white" to="/Simbolo_Del_Arbol">Simbolo del Arbol</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link text-white" to="/Actividades_Navidenas">Actividades Navideñas</Link>
                    </li>
                </ul>
            </div>
            <div className="centro">
                <Routes>
                    <Route path="/" element={<Origen />} />
                    <Route path="/Costumbres" element={<Costumbres />} />
                    <Route path="/Comida" element={<Comida />} />
                    <Route path="/Simbolo_Del_Arbol" element={<Simbolo />} />
                    <Route path="/Actividades_Navidenas" element={<Actividades />} />
                </Routes>

            </div>
            <div className="footer">KEIKO ANDREA TICONA CONDORI</div>
        </div>
        </>
    );
}
export default Principal;