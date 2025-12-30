import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import Card from '../ui/Card';
import {
    ArrowUpRight,
    ArrowDownLeft,
    Filter,
    Search,
    TrendingUp,
    Users,
    Activity,
    Wallet,
    ArrowUpCircle,
    ArrowDownCircle,
    ChevronRight,
    Zap,
    Clock,
    History
} from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';
import Button from '../ui/Button';
import { Link } from 'react-router-dom';

const DashboardOverview = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [txRes, userRes] = await Promise.all([
                    api.get('/payment/transactions'),
                    api.get('/auth/profile') // Assuming there is a profile route
                ]);
                setTransactions(txRes.data);
                setUser(userRes.data);
            } catch (error) {
                console.error('Error fetching dashboard data', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const getPendingStats = () => {
        const now = new Date();
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        const totalPending = transactions.filter(tx => tx.status === 'pending');
        const todayPending = totalPending.filter(tx => new Date(tx.createdAt) >= startOfToday);

        return {
            total: totalPending.length,
            today: todayPending.length
        };
    };

    const pendingStats = getPendingStats();

    const stats = [
        { label: 'Wallet Balance', value: `₹${(user?.walletBalance || 12450).toLocaleString()}`, icon: Wallet, color: 'primary' },
        { label: 'Total Inflow', value: '₹42,800', icon: ArrowUpCircle, color: 'emerald' },
        { label: 'Settled Outflow', value: '₹14,200', icon: ArrowDownCircle, color: 'rose' },
        { label: 'Total Pending', value: pendingStats.total.toString(), icon: Clock, color: 'amber' },
        { label: 'Today Pending', value: pendingStats.today.toString(), icon: History, color: 'indigo' },
        { label: 'Success Rate', value: '98.4%', icon: Activity, color: 'emerald' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Greeting */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">Bonjour, {user?.name?.split(' ')[0] || 'Merchant'}!</h1>
                    <p className="text-slate-500 font-medium mt-1">Here's what is happening with your business today.</p>
                </div>
                <div className="flex gap-2">
                    <Link to="/dashboard/recharges">
                        <Button size="sm" variant="outline" className="h-10">Add Funds</Button>
                    </Link>
                    <Link to="/checkout">
                        <Button size="sm" className="h-10 px-6 border-primary-500/20">
                            <Zap className="w-4 h-4 mr-2 fill-current" />
                            New Payment
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Premium Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                {stats.map((stat, i) => (
                    <Card key={i} className={`relative overflow-hidden group hover:border-primary-500/30 transition-all duration-300 ${stat.color === 'primary' ? 'bg-gradient-to-br from-primary-600 to-indigo-700 text-white border-none' : 'bg-white border-slate-200'
                        }`}>
                        <div className="relative z-10 flex flex-col h-full justify-between">
                            <div className="flex justify-between items-start">
                                <div className={`p-3 rounded-2xl ${stat.color === 'primary' ? 'bg-white/10' :
                                    stat.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
                                        stat.color === 'rose' ? 'bg-rose-50 text-rose-600' :
                                            stat.color === 'indigo' ? 'bg-indigo-50 text-indigo-600' :
                                                'bg-amber-50 text-amber-600'
                                    }`}>
                                    <stat.icon className="w-6 h-6" />
                                </div>
                                <div className={`text-[10px] font-black uppercase tracking-widest ${stat.color === 'primary' ? 'text-white/60' : 'text-slate-400'}`}>
                                    Real-time
                                </div>
                            </div>
                            <div className="mt-8">
                                <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${stat.color === 'primary' ? 'text-white/70' : 'text-slate-400'}`}>{stat.label}</p>
                                <h3 className="text-3xl font-black tracking-tighter">{stat.value}</h3>
                            </div>
                        </div>
                        {/* Decorative background flair */}
                        <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full blur-3xl opacity-20 ${stat.color === 'primary' ? 'bg-white' : 'bg-primary-600'
                            }`}></div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Transaction Table */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex justify-between items-center px-2">
                        <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-primary-600" />
                            Recent Activity
                        </h2>
                        <Link to="/dashboard/recharges" className="text-sm font-bold text-primary-600 hover:text-primary-700 flex items-center transition-colors">
                            View All <ChevronRight size={16} />
                        </Link>
                    </div>

                    <Card className="p-0 overflow-hidden border-slate-200">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                                    <tr>
                                        <th className="px-8 py-5">Transaction</th>
                                        <th className="px-8 py-5">Status</th>
                                        <th className="px-8 py-5 text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {loading ? (
                                        <tr><td colSpan="3" className="p-20 text-center"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full mx-auto"></div></td></tr>
                                    ) : transactions.slice(0, 6).map((tx) => (
                                        <tr key={tx._id} className="hover:bg-slate-50/50 transition-colors group">
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-500 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                                                        {tx.description?.[0] || 'P'}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-bold text-slate-900">{tx.description || 'General Payment'}</div>
                                                        <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{new Date(tx.createdAt).toLocaleDateString()}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <StatusBadge status={tx.status} />
                                            </td>
                                            <td className="px-8 py-5 text-right">
                                                <div className="text-sm font-black text-slate-900">₹{(tx.amount / 100).toLocaleString()}</div>
                                                <div className="text-[10px] text-slate-400 font-mono italic">UTR: {tx._id.slice(-8).toUpperCase()}</div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>

                {/* Right Side Cards */}
                <div className="space-y-6">
                    <Card className="bg-slate-900 text-white border-none p-8 overflow-hidden relative">
                        <div className="relative z-10">
                            <h3 className="text-xl font-bold mb-4">Integrate Now</h3>
                            <p className="text-slate-400 text-sm leading-relaxed mb-6">
                                Use our high-performance APIs to accept payments on your platform. Easy setup in 5 minutes.
                            </p>
                            <Link to="/dashboard/wallet">
                                <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 border-none shadow-none">
                                    Get Secret Keys
                                </Button>
                            </Link>
                        </div>
                        <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary-600/20 rounded-full blur-3xl"></div>
                    </Card>

                    <Card className="p-6 border-slate-100">
                        <h4 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <Users className="w-4 h-4 text-primary-600" />
                            Security Health
                        </h4>
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase">
                                    <span>2FA Protection</span>
                                    <span className="text-emerald-500">Secured</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 rounded-full w-full"></div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase">
                                    <span>API Key Rotation</span>
                                    <span className="text-amber-500">Pending</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-amber-500 rounded-full w-1/2"></div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default DashboardOverview;
