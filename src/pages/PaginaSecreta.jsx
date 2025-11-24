import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { auth } from "../firebaseConfig";
import { signOut } from "firebase/auth";
import { logoutSuccess } from "../features/auth/authSlice";

export default function Dashboard() {
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();

  const handleLogout = async () => {
    await signOut(auth);
    dispatch(logoutSuccess());
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <div className="container text-center">
        <div className="row justify-content-center">
          <div className="col-md-6">

            <div className="card shadow p-4 text-center">
              <h2 className="mb-3">Pagina privada</h2>

              <img
                src={user.photo}
                alt="foto"
                width={80}
                className="rounded-circle mb-3 mx-auto d-block"
                referrerPolicy="no-referrer"
              />


              <h4 className="mb-3">{user.name}</h4>

              <button
                onClick={handleLogout}
                className="btn btn-danger w-100"
              >
                Cerrar sesion
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
