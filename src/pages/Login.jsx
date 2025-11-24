import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { auth, provider } from "../firebaseConfig";
import { signInWithPopup, signOut } from "firebase/auth";
import { loginSuccess, logoutSuccess } from "../features/auth/authSlice";

export default function LoginPage() {
  const dispatch = useDispatch();
  const autenticadoState = useSelector((s) => s.auth);

  const loginGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, provider);

      const user = {
        name: result.user.displayName,
        email: result.user.email,
        photo: result.user.photoURL,
        uid: result.user.uid,
      };

      dispatch(loginSuccess(user));
    } catch (error) {
      console.error("Error en login:", error);
    }
  };

  const logout = async () => {
    await signOut(auth);
    dispatch(logoutSuccess());
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <div className="container text-center">

        <h1 className="mb-4">Ingresa con tu cuenta de Google</h1>

        {!autenticadoState.estaAutenticado ? (
          <>           
            <button className="btn btn-primary" onClick={loginGoogle}>
              Iniciar sesion
            </button>
          </>
        ) : (
          <>
            <p className="mt-3">
              <b>{autenticadoState.user.name}</b>
            </p>            

            <button className="btn btn-danger" onClick={logout}>
              Cerrar sesion
            </button>
          </>
        )}

      </div>
    </div>
  );
}
