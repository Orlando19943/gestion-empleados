import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";
import { setAccessToken, clearAccessToken, getAccessToken } from "../services/auth.service";
import { refreshToken } from "../api/auth.api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await refreshToken();
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        setAccessToken,
        getAccessToken,
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  return useContext(AuthContext);
};
