import {useState, useRef, useEffect } from 'react'
import { useNavigate,Link } from 'react-router-dom'

import { useDispatch } from 'react-redux'
import { setCredentials } from './authSlice'
import { useLoginMutation } from './authApiSlic'

const Login = () => {

    const useRef = useRef()
    const errRef = useRef()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [errMsg, setErrMsg] = useState('')
    
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const [login, {isLoading}] = useLoginMutation()

    const errClass = errMsg ? "errmsg" : "offscreen"
    
    if(isLoading) return <p>Loading...</p>

    const content =(
        <section className='public'>
            <header>
                <h1>Employee Login</h1>
            </header>

            <main className='login'>
                <form className='from' onSubmit={handleSubmit}>
                    <label htmlFor='username'>Username:</label>

                    <input 
                    className='form__input'
                    type='text'
                    id='username'
                    ref={useRef}
                    value={username}
                    onChange={handleUserInput}
                    autoComplete='off'
                    required/>

                    <label htmlFor='password'>Password</label>
                    <input
                    className='form__input'
                    type='password'
                    id='password'
                    onChange={handlePwdInput}
                    value={password}
                    required
                    />
                </form>
            </main>

            <footer>
                <link to='/'>Back to home</link>
            </footer>
        </section>
    )

    return (
        <h1>Login</h1>
    )
}
export default Login