import React from "react";
import { Link } from "react-router-dom";

export default function Restricted() {
  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <div className="container text-center">
        <div className="row justify-content-center">
          <div className="col-md-6">

            <div className="card shadow p-4 text-center">
              <h2 className="mb-3 text-danger">Pagina secreta</h2>

              <p className="mb-4">
                Inicia sesion para ver la pagina super secreta sisi
              </p>

              <Link to="/" className="btn btn-primary w-100">
                Ir al Login
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
