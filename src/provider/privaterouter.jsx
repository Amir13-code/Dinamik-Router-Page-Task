import React from 'react'
import { useState } from 'react'
import { Navigate } from 'react-router'

function PrivateRouter({children}) {
  const [isLogin, setIsLogin] = useState(true)
  if (!isLogin) {
    return <Navigate to={"/"}/>
  }
    return children

}

export default PrivateRouter