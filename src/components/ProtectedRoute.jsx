import { useUser } from "../context/useUser.jsx"
import { Outlet,Navigate } from "react-router-dom"

/* Checks if user is signed in and allowed to navigate to the main page */
export default function ProtectedRoute() {
    const { user } = useUser()
    if(!user || !user.token) return <Navigate to="/signin" replace/>
    return(<Outlet/>)
}