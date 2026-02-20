import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await signup(name, email, password, confirmPassword);
        if (success) {
            navigate('/');
        }
    };

    return (
        <div className="min-h-screen bg-black/80 bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] bg-cover bg-center bg-no-repeat bg-blend-overlay">
            <div className="flex flex-col items-center justify-center min-h-screen">
                <div className="w-full max-w-md p-10 bg-black/75 rounded-md shadow-lg">
                    <h1 className="text-3xl font-bold text-white mb-8">Sign Up</h1>
                    <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="p-3 rounded bg-[#333] text-white focus:outline-none focus:bg-[#444]"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            className="p-3 rounded bg-[#333] text-white focus:outline-none focus:bg-[#444]"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            className="p-3 rounded bg-[#333] text-white focus:outline-none focus:bg-[#444]"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Confirm Password"
                            className="p-3 rounded bg-[#333] text-white focus:outline-none focus:bg-[#444]"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                        <button
                            type="submit"
                            className="p-3 rounded bg-netflix-red text-white font-bold hover:bg-red-700 transition duration-200 mt-4"
                        >
                            Sign Up
                        </button>
                    </form>
                    <div className="mt-8 text-gray-400">
                        Already have an account?{' '}
                        <Link to="/login" className="text-white hover:underline">
                            Sign in now
                        </Link>
                        .
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
