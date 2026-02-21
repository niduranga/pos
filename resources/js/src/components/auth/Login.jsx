import React, { useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setLoginDetails } from '../../store/slices/authSlice';
import { useNavigate } from 'react-router';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/login', {
                email,
                password
            });
            console.log(response.data)

            dispatch(setLoginDetails({
                user: response.data.user,
                permissions: response.data.permissions,
                role: response.data.user.role
            }));

            navigate('/app/dashboard');
        } catch (error) {
            alert("Login Failed! Check your credentials.");
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '100px auto', padding: '20px', border: '1px solid #ddd' }}>
            <h2>POS Login</h2>
            <form onSubmit={handleLogin}>
                <input
                    type="email" placeholder="Email" required
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ width: '100%', marginBottom: '10px', padding: '10px' }}
                />
                <input
                    type="password" placeholder="Password" required
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ width: '100%', marginBottom: '10px', padding: '10px' }}
                />
                <button type="submit" style={{ width: '100%', padding: '10px', background: 'blue', color: 'white' }}>
                    Login
                </button>
            </form>
        </div>
    );
};

export default Login;
