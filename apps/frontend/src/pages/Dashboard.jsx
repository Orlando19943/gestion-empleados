import { useState, useEffect } from 'react'
import { AuthProvider , useAuth}  from '../context/AuthContext';
import { getUserByEmail, getUsers } from '../api/users.api';

function Dashboard() {

  const { user, accessToken, getAccessToken } = useAuth();

  const onClickShowToken = async () => {
    const data = await getUserByEmail("orlando@example.com");
    console.log("Token obtenido:", data);
  }

  return (
    <>
      <h1>Dashboard</h1>
      <button onClick={onClickShowToken}>
        Show Access Token
      </button>
      
    </>
  )
}

export default Dashboard
