import { useState, useEffect } from 'react'
import { AuthProvider , useAuth}  from '../context/AuthContext';

function Home() {

  const { user, accessToken, getAccessToken, getIsAuthenticated } = useAuth();


  return (
    <>
      <h1>Inicio</h1>
      
    </>
  )
}

export default Home
