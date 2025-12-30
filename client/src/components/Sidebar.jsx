import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    CreditCard,
    ArrowDownCircle,
    Key,
    Building2,
    Settings,
    LogOut,
    ShieldCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { logout, user } = useAuth();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
        { icon: CreditCard, label: 'Recharges', path: '/dashboard/recharges' },
        { icon: ArrowDownCircle, label: 'Withdrawals', path: '/dashboard/withdrawals' },
        { icon: Key, label: 'API & Tokens', path: '/dashboard/wallet' },
        { icon: Building2, label: 'Settlement Banks', path: '/dashboard/banks' },
        { icon: ShieldCheck, label: 'Admin Terminal', path: '/admin', adminOnly: true },
        { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
    ];

    return (
        <aside className="w-64 bg-white border-r border-slate-200 h-[calc(100vh-5rem)] sticky top-20 hidden md:flex flex-col p-4">
            <nav className="space-y-1 flex-1">
                {menuItems.map((item) => {
                    if (item.adminOnly && !user?.isAdmin) return null;
                    const Icon = item.icon;
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                                    ? 'bg-primary-50 text-primary-600 font-semibold'
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                }`
                            }
                        >
                            <Icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${
                                // Custom coloring for active state icons if needed
                                ''
                                }`} />
                            <span>{item.label}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <div className="pt-4 border-t border-slate-100">
                <button
                    onClick={logout}
                    className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-all duration-200 group"
                >
                    <LogOut className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
