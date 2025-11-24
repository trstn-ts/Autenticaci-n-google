import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

export default function Navbar() {
  const { estaAutenticado, user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();  

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
        <Link className="navbar-brand" to="/"> Autenticacion con Google Firebase </Link>
        <div className="d-flex align-items-center ms-3">
            {estaAutenticado ? (
            <>
                <img
                src={user.photo}
                alt="foto"
                width={40}
                height={40}
                className="rounded-circle me-2"
                referrerPolicy="no-referrer"
                />              
            </>
            ) : null}
        </div>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"><span className="navbar-toggler-icon"></span></button>

        <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                <Link className="nav-link" to="/"> Login </Link>
                </li>
              
                <li className="nav-item">
                <Link className="nav-link" to="/dashboard"> Pagina secreta </Link>            
                </li>
            </ul>
        </div>
    </nav>
  );
}
