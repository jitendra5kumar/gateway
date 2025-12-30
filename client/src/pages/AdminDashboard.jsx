import React, { useEffect } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import {
    LayoutDashboard,
    CreditCard,
    ArrowLeft,
    Users,
    Settings
} from 'lucide-react';

const AdminDashboard = () => {
    const { user, loading } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && (!user || !user.isAdmin)) {
            navigate('/dashboard');
        }
    }, [user, loading, navigate]);

    if (loading) return null;

    const menuItems = [
        { icon: LayoutDashboard, label: 'Overview', path: '/admin/overview' },
        { icon: CreditCard, label: 'Manage Recharges', path: '/admin/recharges' },
        { icon: Users, label: 'Users', path: '/admin/users' },
        { icon: Settings, label: 'Platform Settings', path: '/admin/settings' },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />
            <div className="flex-1 flex pt-16 max-w-7xl mx-auto w-full">
                {/* Admin Sidebar */}
                <aside className="w-64 bg-white border-r border-slate-200 h-[calc(100vh-4rem)] sticky top-16 hidden md:flex flex-col p-4">
                    <div className="mb-6 px-4">
                        <span className="text-[10px] font-bold text-primary-600 uppercase tracking-widest">Admin Control</span>
                    </div>
                    <nav className="space-y-1 flex-1">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                                            ? 'bg-primary-600 text-white font-semibold border border-primary-500'
                                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                                        }`
                                    }
                                >
                                    <Icon className="w-5 h-5" />
                                    <span>{item.label}</span>
                                </NavLink>
                            );
                        })}
                    </nav>

                    <div className="pt-4 border-t border-slate-100">
                        <NavLink
                            to="/dashboard"
                            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all duration-200"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            <span className="font-medium">User View</span>
                        </NavLink>
                    </div>
                </aside>

                <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;
