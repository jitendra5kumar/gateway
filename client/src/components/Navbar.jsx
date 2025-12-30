import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, CreditCard, LayoutDashboard, Terminal, Shield, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
        setIsOpen(false);
    };

    const isActive = (path) => location.pathname === path;

    const NavLink = ({ to, icon: Icon, children }) => (
        <Link
            to={to}
            onClick={() => setIsOpen(false)}
            className={`flex items-center px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${isActive(to)
                ? 'bg-primary-50 text-primary-700 border border-primary-100'
                : 'text-slate-600 hover:text-primary-600 hover:bg-slate-50 border border-transparent'
                }`}
        >
            {Icon && <Icon className="w-4 h-4 mr-2" />}
            {children}
        </Link>
    );

    return (
        <nav className="fixed top-0 w-full z-50 glass border-b border-white/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/dashboard" className="flex-shrink-0 flex items-center group">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-secondary-600 flex items-center justify-center text-white font-bold text-lg border border-primary-500/20 group-hover:border-primary-500/40 transition-all">
                                P
                            </div>
                            <span className="ml-2 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
                                PayGate
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-2">
                        {user ? (
                            <>
                                <NavLink to="/dashboard" icon={LayoutDashboard}>Dashboard</NavLink>
                                <NavLink to="/checkout" icon={CreditCard}>New Payment</NavLink>
                                {user.isAdmin && (
                                    <NavLink to="/admin" icon={Shield}>Admin</NavLink>
                                )}
                                <NavLink to="/developer" icon={Terminal}>Developer</NavLink>

                                <div className="h-6 w-px bg-slate-200 mx-2" />

                                <button
                                    onClick={handleLogout}
                                    className="flex items-center px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors"
                                >
                                    <LogOut className="h-4 w-4 mr-2" />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link to="/login">
                                <button className="px-6 py-2 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors active:scale-95 border border-slate-800">
                                    Login
                                </button>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden glass border-t border-slate-100 absolute w-full left-0 animate-fade-in">
                    <div className="px-4 py-6 space-y-2">
                        {user ? (
                            <>
                                <NavLink to="/dashboard" icon={LayoutDashboard}>Dashboard</NavLink>
                                <NavLink to="/checkout" icon={CreditCard}>New Payment</NavLink>
                                {user.isAdmin && (
                                    <NavLink to="/admin" icon={Shield}>Admin</NavLink>
                                )}
                                <NavLink to="/developer" icon={Terminal}>Developer</NavLink>
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors"
                                >
                                    <LogOut className="h-4 w-4 mr-2" />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link to="/login" onClick={() => setIsOpen(false)}>
                                <button className="w-full px-6 py-3 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors border border-slate-800">
                                    Login
                                </button>
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
