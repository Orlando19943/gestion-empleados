import { useState, useEffect } from 'react'
import { AuthProvider , useAuth}  from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

import { login } from '../api/auth.api';

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('orlando@example.com');
    const [password, setPassword] = useState('orlando123');
    const { setUser, getAccessToken, setAccessToken  } = useAuth();

    const handleSubmit = async (e) => {
        const result = await login(email, password);
        if (result.data && result.data.token) {
            setAccessToken(result.data.token);
            setUser({ 
                id: result.data.id,
                email: result.data.user
            });
            navigate('/dashboard');
        }
    };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Iniciar sesión
          </h1>
          <p className="text-slate-500 mt-2">
            Ingresa tus credenciales para continuar
          </p>
        </div>
        <form className="space-y-5">
          <div>
            <label className="block mb-2 text-sm font-medium text-slate-700">
              Correo electrónico
            </label>

            <input
              type="email"
              placeholder="correo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-full
                px-4
                py-3
                border
                border-slate-300
                rounded-lg
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
              "
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-slate-700">
              Contraseña
            </label>

            <input
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="
                w-full
                px-4
                py-3
                border
                border-slate-300
                rounded-lg
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
              "
            />
          </div>
          

          <button
            type="button"
            className="
              w-full
              bg-blue-600
              text-white
              py-3
              rounded-lg
              font-semibold
              hover:bg-blue-700
              transition
            "
            onClick={handleSubmit}
          >
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login