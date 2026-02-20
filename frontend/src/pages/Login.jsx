import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await login(email, password);
        if (success) {
            navigate('/');
        }
    };

    return (
        <div className="min-h-screen bg-black/80 bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] bg-cover bg-center bg-no-repeat bg-blend-overlay">
            <div className="flex flex-col items-center justify-center min-h-screen">
                <div className="w-full max-w-md p-10 bg-black/75 rounded-md shadow-lg">
                    <h1 className="text-3xl font-bold text-white mb-8">Sign In</h1>
                    <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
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
                        <button
                            type="submit"
                            className="p-3 rounded bg-netflix-red text-white font-bold hover:bg-red-700 transition duration-200 mt-4"
                        >
                            Sign In
                        </button>
                    </form>
                    <div className="flex justify-between items-center text-gray-400 text-sm mt-4">
                        <label className="flex items-center space-x-1 cursor-pointer">
                            <input type="checkbox" className="accent-gray-500" />
                            <span>Remember me</span>
                        </label>
                        <span className="hover:underline cursor-pointer">Need help?</span>
                    </div>
                    <div className="mt-8 text-gray-400">
                        New to NetClicks?{' '}
                        <Link to="/signup" className="text-white hover:underline">
                            Sign up now
                        </Link>
                        .
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
