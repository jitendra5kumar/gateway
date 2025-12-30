import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { Search, Filter, ChevronLeft, ChevronRight, CheckCircle2, XCircle, Clock } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';

const AdminRechargeModule = () => {
    const [recharges, setRecharges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [total, setTotal] = useState(0);
    const [status, setStatus] = useState('pending');

    const fetchRecharges = async () => {
        setLoading(true);
        try {
            const params = { page, limit, status };
            const { data } = await api.get('/admin/recharges', { params });
            setRecharges(data.recharges);
            setTotal(data.total);
        } catch (error) {
            console.error('Error fetching admin recharges', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecharges();
    }, [page, limit, status]);

    const handleAction = async (id, newStatus) => {
        if (!window.confirm(`Are you sure you want to ${newStatus} this recharge?`)) return;
        try {
            await api.put(`/admin/recharges/${id}`, { status: newStatus });
            fetchRecharges();
        } catch (error) {
            alert('Failed to update status');
        }
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Platform Recharge Management</h2>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-slate-200">
                {['pending', 'completed', 'rejected'].map((s) => (
                    <button
                        key={s}
                        onClick={() => { setStatus(s); setPage(1); }}
                        className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${status === s
                                ? 'border-primary-600 text-primary-600'
                                : 'border-transparent text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        {s.charAt(0).toUpperCase() + s.slice(1)} Recharge
                    </button>
                ))}
            </div>

            {/* Table */}
            <Card className="overflow-hidden p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Order ID / UTR</th>
                                <th className="px-6 py-4">Amount</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr><td colSpan="5" className="p-12 text-center text-slate-500">Loading...</td></tr>
                            ) : recharges.length === 0 ? (
                                <tr><td colSpan="5" className="p-12 text-center text-slate-500">No {status} recharges.</td></tr>
                            ) : recharges.map((r) => (
                                <tr key={r._id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-bold text-slate-900">{r.userId?.name}</div>
                                        <div className="text-xs text-slate-400">{r.userId?.email}</div>
                                        <div className="text-[10px] text-primary-600 font-mono mt-1">{r.userId?.merchantId}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-slate-900">{r.orderId}</div>
                                        <div className="text-xs text-slate-500 font-mono">UTR: {r.utrNumber}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold text-slate-900">₹{r.amount.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <StatusBadge status={r.status} />
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        {r.status === 'pending' && (
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    size="sm"
                                                    variant="primary"
                                                    className="bg-emerald-600 hover:bg-emerald-700 h-8 px-3"
                                                    onClick={() => handleAction(r._id, 'completed')}
                                                >
                                                    Approve
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className="text-rose-600 border-rose-200 hover:bg-rose-50 h-8 px-3"
                                                    onClick={() => handleAction(r._id, 'rejected')}
                                                >
                                                    Reject
                                                </Button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-4 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-sm text-slate-500">Total {total} records</span>
                    <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline" disabled={page === 1} onClick={() => setPage(page - 1)}>
                            <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <span className="text-sm font-medium">{page} / {Math.ceil(total / limit) || 1}</span>
                        <Button size="sm" variant="outline" disabled={page >= Math.ceil(total / limit)} onClick={() => setPage(page + 1)}>
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default AdminRechargeModule;
