import "../styles/login.scss"
import FormGroup from '../components/FormGroup.jsx'
import { Link, useNavigate } from 'react-router'
import { useEffect, useState } from "react"
import { useAuth } from "../hooks/useAuth.js"

const Login = () => {

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate();

    const { loginHandler, user } = useAuth()


    useEffect(() => {
        console.log(user);
    }, [user])

    const submitHandler = async (e) => {
        e.preventDefault();
        await loginHandler({ username, password })
        navigate("/")
    }

    return (
        <div className='login-page'>
            <div className="form-container">
                <div className="logo">
                    <img src="./OIPpng.png" alt="" />
                    <h1>Moodify</h1>
                </div>
                <h1>Login</h1>
                <form onSubmit={submitHandler} >
                    <FormGroup placeholder="Username" label="username" value={username} onChange={(e) => setUsername(e.target.value)} />
                    <FormGroup placeholder="Password" label="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    <button className='button'>Submit</button>
                </form>
                <p>Don't have an Account? <Link to={"/register"}>Register</Link> </p>
            </div>
        </div>
    )
}

export default Login
