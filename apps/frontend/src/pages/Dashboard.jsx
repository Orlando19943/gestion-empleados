import { useState, useEffect } from 'react'
import { AuthProvider , useAuth}  from '../context/AuthContext';
import { getUserByEmail, getUsers } from '../api/users.api';
import DashboardLayout from "../layouts/DashboardLayout";

function Dashboard() {

  const { user, accessToken, getAccessToken } = useAuth();

  const onClickShowToken = async () => {
    const data = await getUserByEmail("orlando@example.com");
    console.log("Token obtenido:", data);
  }
    return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-slate-500">
            Usuarios
          </h3>

          <p className="text-4xl font-bold mt-2">
            124
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-slate-500">
            Ventas
          </h3>

          <p className="text-4xl font-bold mt-2">
            52
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-slate-500">
            Clientes
          </h3>

          <p className="text-4xl font-bold mt-2">
            38
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard
