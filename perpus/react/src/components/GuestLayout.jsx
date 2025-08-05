import React, { use } from 'react'
import {Outlet, Navigate} from 'react-router-dom'
import { useStateContext } from '../contexts/ContextProvider'
export default function GuestLayout() {
  const {token} = useStateContext()
  if(token) return <Navigate to="/" />
  return (
    <div>
        <div>
            For guest user only
        <Outlet />
        </div>
    </div>
  )
}
