import { useEffect, useState } from 'react'
import FormGroup from '../components/FormGroup'
import "../styles/register.scss"
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'

const Register = () => {

    const { registerHandler, user } = useAuth()

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [email, setEmail] = useState("")

    useEffect(() => {
        console.log(user);
    }, [user])

    const handleSubmit = async (e) => {
        e.preventDefault();
        await registerHandler({ username, password, email })
    }

    return (
        <div className='register-page'>
            <div className="form-container">
                <div className="logo">
                    <img src="./OIPpng.png" alt="" />
                    <h1>Moodify</h1>
                </div>
                <h1>Register</h1>
                <form onSubmit={handleSubmit}>
                    <FormGroup placeholder="Username" label="username" value={username} onChange={(e) => setUsername(e.target.value)} />
                    <FormGroup placeholder="Email" label="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <FormGroup placeholder="Password" label="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    <button className='button'>Submit</button>
                </form>
                <p>Already have an Account? <Link to={"/login"}>Login</Link> </p>
            </div>
        </div>
    )
}

export default Register
