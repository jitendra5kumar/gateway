import { useEffect, useState } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import { Users, CreditCard, ShoppingBag, TrendingUp, Search, Clock, History } from 'lucide-react';
import StatusBadge from '../components/ui/StatusBadge';

const AdminOverview = () => {
    const { user, loading: authLoading } = useAuth();
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const statsRes = await api.get('/admin/dashboard');
                const paymentsRes = await api.get('/admin/payments');
                setStats(statsRes.data);
                setPayments(paymentsRes.data);
            } catch (error) {
                console.error('Error fetching admin data', error);
            } finally {
                setLoading(false);
            }
        };

        if (user && user.isAdmin) {
            fetchData();
        }
    }, [user, authLoading]);

    if (authLoading || loading) return <div className="p-12 text-center text-slate-500">Loading admin data...</div>;

    const StatCard = ({ title, value, icon: Icon, color }) => (
        <Card>
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-500 text-sm font-medium">{title}</p>
                    <h3 className="text-3xl font-bold mt-2 text-slate-900">{value}</h3>
                </div>
                <div className={`p-3 rounded-xl ${color}`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
            </div>
        </Card>
    );

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Admin Overview</h1>
                <p className="text-slate-500 mt-1">Platform-wide statistics and management.</p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                <StatCard
                    title="Total Revenue"
                    value={`₹${stats?.totalRevenue?.toFixed(2) || '0.00'}`}
                    icon={TrendingUp}
                    color="bg-emerald-500"
                />
                <StatCard
                    title="Total Orders"
                    value={stats?.totalOrders || 0}
                    icon={ShoppingBag}
                    color="bg-amber-500"
                />
                <StatCard
                    title="Total Users"
                    value={stats?.totalUsers || 0}
                    icon={Users}
                    color="bg-violet-500"
                />
                <StatCard
                    title="Transactions"
                    value={stats?.transactionCount || 0}
                    icon={CreditCard}
                    color="bg-blue-500"
                />
                <StatCard
                    title="Total Pending"
                    value={payments.filter(p => p.status === 'pending').length}
                    icon={Clock}
                    color="bg-orange-500"
                />
                <StatCard
                    title="Today Pending"
                    value={payments.filter(p => p.status === 'pending' && new Date(p.createdAt).toDateString() === new Date().toDateString()).length}
                    icon={History}
                    color="bg-rose-500"
                />
            </div>

            <Card className="overflow-hidden p-0">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center group">
                    <h2 className="text-lg font-bold text-slate-900">Recent Transactions</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full sm:w-64 pl-10 pr-4 py-2 rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500 transition-all text-sm"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4 text-right">Amount</th>
                                <th className="px-6 py-4 text-center">Status</th>
                                <th className="px-6 py-4">Provider</th>
                                <th className="px-6 py-4 text-right">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {payments.map((payment) => (
                                <tr key={payment._id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4 text-sm font-medium text-slate-900">
                                        {payment.user?.name || 'Unknown'}
                                        <div className="text-xs text-slate-400 font-normal">{payment.user?.email}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold text-slate-900 text-right">
                                        {(payment.amount / 100).toFixed(2)} {payment.currency?.toUpperCase()}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <StatusBadge status={payment.status} />
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-500">
                                        <span className="bg-slate-100 px-2 py-1 rounded border border-slate-200 text-xs font-mono">
                                            {payment.provider}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-500 text-right">
                                        {new Date(payment.createdAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default AdminOverview;
