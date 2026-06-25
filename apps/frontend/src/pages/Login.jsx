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
    <>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="button" onClick={handleSubmit}>
          Login
        </button>
      </form>
    </>
  )
}

export default Login