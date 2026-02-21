import { Routes, Route } from 'react-router';
import Login from './components/auth/Login';
import Dashboard from "./components/Dashbord.jsx";

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/app/dashboard" element={<Dashboard/>} />
        </Routes>
    );
}
