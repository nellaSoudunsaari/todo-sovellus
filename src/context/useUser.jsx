import { useContext } from "react"
import { UserContext } from "./UserContext.js"

/* Provides access to context -> also enabling access to user state and related functions */
export const useUser = () =>{
    return useContext(UserContext)
}