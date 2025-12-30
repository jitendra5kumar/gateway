import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Modal from '../ui/Modal';
import {
    Search,
    Filter,
    ChevronLeft,
    ChevronRight,
    Download,
    Plus,
    Building2,
    ArrowDownRight,
    History,
    Calendar,
    AlertCircle,
    Clock,
    RefreshCcw
} from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';

const WithdrawModule = () => {
    const [withdrawals, setWithdrawals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [total, setTotal] = useState(0);
    const [status, setStatus] = useState('');
    const [banks, setBanks] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [stats, setStats] = useState({ totalPending: 0, todayPending: 0 });

    const [filters, setFilters] = useState({
        withdrawId: '',
        startDate: '',
        endDate: ''
    });

    const [form, setForm] = useState({
        amount: '',
        bankId: ''
    });

    const fetchData = async () => {
        setLoading(true);
        try {
            const params = {
                page,
                limit,
                status,
                ...filters
            };
            const [withdrawRes, bankRes] = await Promise.all([
                api.get('/wallet/withdraw-history', { params }), // Need to update backend for filters/pagination on this route
                api.get('/bank')
            ]);

            // Note: I should update backend to support pagination/filters for withdrawals too
            // For now, I'll simulate or prepare the frontend hooks
            const wdData = withdrawRes.data;
            setWithdrawals(wdData.withdrawals || wdData);
            setTotal(wdData.total || (wdData.length || 0));
            setStats({
                totalPending: wdData.totalPending || 0,
                todayPending: wdData.todayPending || 0
            });

            setBanks(bankRes.data);
            if (bankRes.data.length > 0 && !form.bankId) {
                setForm(prev => ({ ...prev, bankId: bankRes.data.find(b => b.isDefault)?._id || bankRes.data[0]._id }));
            }
        } catch (error) {
            console.error('Error fetching data', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [page, limit, status]);

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const applyFilters = () => {
        setPage(1);
        fetchData();
    };

    const resetFilters = () => {
        setFilters({ withdrawId: '', startDate: '', endDate: '' });
        setStatus('');
        setPage(1);
    };

    const handleWithdrawSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/wallet/withdraw', form);
            setShowModal(false);
            setForm({ ...form, amount: '' });
            fetchData();
            alert('Withdrawal request submitted successfully!');
        } catch (error) {
            alert(error.response?.data?.message || 'Withdrawal failed');
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Withdrawals</h2>
                    <p className="text-slate-500 mt-1 mt-1 flex items-center gap-2">
                        <History className="w-4 h-4" />
                        Manage your funds and withdrawal requests.
                    </p>
                </div>
                <Button onClick={() => setShowModal(true)} className="group border-primary-500/20">
                    <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
                    Request Payout
                </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-white border-slate-100 hover:border-primary-100 transition-all group">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Payouts</p>
                            <h4 className="text-2xl font-black text-slate-900 mt-1">₹{(total * 1000).toLocaleString()}</h4>
                        </div>
                        <div className="p-3 bg-primary-50 text-primary-600 rounded-2xl group-hover:scale-110 transition-transform">
                            <Download className="w-5 h-5" />
                        </div>
                    </div>
                </Card>
                <Card className="bg-white border-slate-100 group">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Pending</p>
                            <h4 className="text-2xl font-black text-slate-900 mt-1">{stats.totalPending}</h4>
                        </div>
                        <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl group-hover:scale-110 transition-transform">
                            <Clock className="w-5 h-5" />
                        </div>
                    </div>
                </Card>
                <Card className="bg-white border-slate-100 group">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Today Pending</p>
                            <h4 className="text-2xl font-black text-slate-900 mt-1">{stats.todayPending}</h4>
                        </div>
                        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl group-hover:scale-110 transition-transform">
                            <History className="w-5 h-5" />
                        </div>
                    </div>
                </Card>
            </div>

            {/* Powerful Filters */}
            <Card className="p-6 border-slate-200 bg-white/50 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2 text-slate-900 font-bold">
                        <Filter className="w-4 h-4 text-primary-600" />
                        <span>Filter History</span>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-4 space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Withdraw ID</label>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                                name="withdrawId"
                                value={filters.withdrawId}
                                onChange={handleFilterChange}
                                placeholder="Search by ID..."
                                className="pl-10 !bg-white border-slate-200 focus:border-primary-500"
                            />
                        </div>
                    </div>
                    <div className="md:col-span-5 space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Time Period</label>
                        <div className="flex gap-2">
                            <div className="relative flex-1">
                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 z-10" />
                                <Input type="date" name="startDate" value={filters.startDate} onChange={handleFilterChange} className="pl-10 !bg-white" />
                            </div>
                            <div className="relative flex-1">
                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 z-10" />
                                <Input type="date" name="endDate" value={filters.endDate} onChange={handleFilterChange} className="pl-10 !bg-white" />
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-3 flex items-end gap-2">
                        <Button onClick={applyFilters} className="flex-1 bg-slate-900 hover:bg-slate-800 border-none text-white font-bold h-[46px]">
                            Search Records
                        </Button>
                        <Button variant="outline" onClick={resetFilters} className="px-4 h-[46px] border-slate-200 hover:bg-slate-50">
                            <RefreshCcw className="w-4 h-4 text-slate-500" />
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Tabs & Table */}
            <div className="space-y-4">
                <div className="flex gap-1 p-1 bg-slate-100 rounded-2xl w-fit">
                    {['', 'pending', 'approved', 'rejected'].map((s) => (
                        <button
                            key={s}
                            onClick={() => { setStatus(s); setPage(1); }}
                            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 uppercase tracking-wider ${status === s
                                ? 'bg-white text-primary-600 border border-slate-200'
                                : 'text-slate-500 hover:text-slate-700 border border-transparent'
                                }`}
                        >
                            {s === '' ? 'All Payouts' : s}
                        </button>
                    ))}
                </div>

                <Card className="overflow-hidden p-0 border-slate-200">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100">
                                <tr>
                                    <th className="px-8 py-5">Payout Details</th>
                                    <th className="px-8 py-5">Bank Account</th>
                                    <th className="px-8 py-5">Amount</th>
                                    <th className="px-8 py-5">Status</th>
                                    <th className="px-8 py-5">Applied Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {loading ? (
                                    <tr><td colSpan="5" className="p-20 text-center"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full mx-auto"></div></td></tr>
                                ) : withdrawals.length === 0 ? (
                                    <tr><td colSpan="5" className="p-20 text-center">
                                        <div className="max-w-xs mx-auto space-y-3">
                                            <div className="p-4 bg-slate-50 rounded-full w-fit mx-auto text-slate-300">
                                                <History className="w-10 h-10" />
                                            </div>
                                            <h5 className="font-bold text-slate-900">No records found</h5>
                                            <p className="text-sm text-slate-500">Try adjusting your filters or status tabs.</p>
                                        </div>
                                    </td></tr>
                                ) : withdrawals.map((w) => (
                                    <tr key={w._id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2.5 bg-slate-100 text-slate-500 rounded-xl group-hover:bg-white group-hover:text-primary-600 group-hover:border-slate-200 border border-transparent transition-all">
                                                    <ArrowDownRight className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-bold text-slate-900">#WD-{w._id.substring(18).toUpperCase()}</div>
                                                    <div className="text-[10px] text-slate-400 font-mono tracking-tighter">{w._id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                                                    <Building2 className="w-4 h-4 text-slate-400" />
                                                </div>
                                                <div>
                                                    <div className="text-xs font-bold text-slate-700">{w.bankId?.bankName || 'Unknown Bank'}</div>
                                                    <div className="text-[10px] text-slate-400">A/C: ****{w.bankId?.accountNumber?.slice(-4)}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="text-sm font-black text-slate-900">₹{w.amount?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <StatusBadge status={w.status} />
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="text-xs font-medium text-slate-500">{new Date(w.createdAt).toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' })}</div>
                                            <div className="text-[10px] text-slate-400">{new Date(w.createdAt).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="px-8 py-5 bg-slate-50/30 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-6">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                                Showing {withdrawals.length} of {total}
                            </span>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Rows:</span>
                                <select
                                    value={limit}
                                    onChange={(e) => setLimit(Number(e.target.value))}
                                    className="bg-transparent text-xs font-bold text-slate-900 outline-none cursor-pointer"
                                >
                                    {[10, 25, 50, 100].map(l => <option key={l} value={l}>{l}</option>)}
                                </select>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={page === 1}
                                onClick={() => setPage(page - 1)}
                                className="!p-2 min-w-0"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </Button>
                            <div className="flex items-center gap-1.5">
                                <input
                                    type="number"
                                    value={page}
                                    onChange={(e) => setPage(Math.min(Math.max(1, Number(e.target.value)), Math.ceil(total / limit)))}
                                    className="w-10 text-center text-xs font-black bg-white border border-slate-200 rounded-lg py-1.5"
                                />
                                <span className="text-xs font-bold text-slate-400">/ {Math.ceil(total / limit) || 1}</span>
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={page >= Math.ceil(total / limit)}
                                onClick={() => setPage(page + 1)}
                                className="!p-2 min-w-0"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Payout Modal */}
            <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Request Funds Withdrawal">
                <form onSubmit={handleWithdrawSubmit} className="space-y-6">
                    <div className="p-4 bg-primary-50 rounded-2xl flex gap-3 items-start border border-primary-100">
                        <AlertCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                        <div>
                            <h6 className="text-sm font-bold text-primary-900">Available Balance: ₹12,450.00</h6>
                            <p className="text-xs text-primary-700 leading-relaxed mt-1">Funds will be credited to your selected bank account within 24-48 hours after approval.</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Amount (INR)</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                                <Input
                                    type="number"
                                    placeholder="500.00"
                                    className="pl-8"
                                    value={form.amount}
                                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Withdrawal Bank</label>
                            {banks.length === 0 ? (
                                <div className="p-4 bg-rose-50 border border-dashed border-rose-200 rounded-2xl text-center">
                                    <p className="text-xs font-bold text-rose-600">No bank accounts found.</p>
                                    <Button size="sm" variant="ghost" className="mt-2 text-rose-700 underline" onClick={() => {/* Navigate to banks */ }}>
                                        Add Bank Account First
                                    </Button>
                                </div>
                            ) : (
                                <select
                                    className="w-full px-4 py-3 rounded-2xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary-500/10 transition-all text-sm font-bold outline-none"
                                    value={form.bankId}
                                    onChange={(e) => setForm({ ...form, bankId: e.target.value })}
                                    required
                                >
                                    {banks.map(b => (
                                        <option key={b._id} value={b._id}>
                                            {b.bankName} (****{b.accountNumber.slice(-4)})
                                        </option>
                                    ))}
                                </select>
                            )}
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <Button type="submit" className="flex-1" disabled={banks.length === 0 || !form.amount}>
                            Confirm Payout
                        </Button>
                        <Button type="button" variant="outline" className="flex-1" onClick={() => setShowModal(false)}>
                            Cancel
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default WithdrawModule;
