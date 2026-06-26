import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";
import { setAccessToken, clearAccessToken, getAccessToken, setUserId, getUserId } from "../services/auth.service";
import { refreshToken } from "../api/auth.api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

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
        getUserId,
        setUserId,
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
