import { useContext } from "react"
import { login, logout, register, getMe } from "../services/auth.api.js"
import { AuthContext } from "../auth.context"

export const useAuth = () => {

    const { setUser, setLoading, user, loading } = useContext(AuthContext)

    const loginHandler = async ({ username, password }) => {
        setLoading(true)
        const response = await login({ username, password })
        console.log(response);
        setUser(response.user)
        setLoading(false)
    }
    
    const registerHandler = async ({ username, email, password }) => {
        setLoading(true)
        const response = await register({ username, email, password })
        setUser(response.user)
        setLoading(false)
    }

    const logoutHandler = async () => {
        setLoading(true)
        await logout()
        setUser(null)
        setLoading(false)
    }

    const getMeHandler = async () => {
        setLoading(true)
        const response = await getMe()
        setUser(response.user)
        setLoading(false)
    }

    return { loginHandler, logoutHandler, getMeHandler,registerHandler, user, loading }
}
