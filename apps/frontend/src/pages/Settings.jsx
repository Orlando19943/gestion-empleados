import { useState, useEffect } from 'react'
import { AuthProvider , useAuth}  from '../context/AuthContext';
import { getUserByEmail, getUsers } from '../api/users.api';
import HomeLayout from "../layouts/HomeLayout";
import Card from '../components/Card';

function Settings() {

  const { getUserId, accessToken, getAccessToken } = useAuth();
  const [userData, setUserData] = useState(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const onClickGetUsers = async () => {
    const data = await getUsers(page, limit);
    console.log("Token obtenido:", data);
  }

    return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Settings
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Ventas" value="52" />
        <Card title="Clientes" value="38" />
        <Card title="Usuarios" value="124" />
      </div>
    </div>  
  );
}

export default Settings