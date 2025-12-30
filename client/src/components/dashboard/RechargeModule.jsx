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
    Plus,
    Zap,
    Calendar,
    AlertCircle,
    TrendingUp,
    Clock,
    History,
    CreditCard,
    RefreshCcw
} from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';

const RechargeModule = () => {
    const [recharges, setRecharges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [total, setTotal] = useState(0);
    const [status, setStatus] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [stats, setStats] = useState({ totalPending: 0, todayPending: 0 });

    const [filters, setFilters] = useState({
        orderId: '',
        utrNumber: '',
        startDate: '',
        endDate: ''
    });

    const [form, setForm] = useState({
        amount: '',
        utrNumber: '',
        paymentMethod: 'UPI',
        orderId: ''
    });

    const fetchRecharges = async () => {
        setLoading(true);
        try {
            const params = {
                page,
                limit,
                status,
                ...filters
            };
            const { data } = await api.get('/recharge', { params });
            setRecharges(data.recharges);
            setTotal(data.total);
            setStats({
                totalPending: data.totalPending,
                todayPending: data.todayPending
            });
        } catch (error) {
            console.error('Error fetching recharges', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecharges();
    }, [page, limit, status]);

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const applyFilters = () => {
        setPage(1);
        fetchRecharges();
    };

    const resetFilters = () => {
        setFilters({ orderId: '', utrNumber: '', startDate: '', endDate: '' });
        setStatus('');
        setPage(1);
    };

    const handleRechargeSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/recharge', {
                ...form,
                amount: Number(form.amount),
                orderId: form.orderId || `REC${Date.now()}`
            });
            setShowModal(false);
            setForm({ amount: '', utrNumber: '', paymentMethod: 'UPI', orderId: '' });
            fetchRecharges();
            alert('Recharge request submitted for verification!');
        } catch (error) {
            alert(error.response?.data?.message || 'Recharge submission failed');
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Recharge Records</h2>
                    <p className="text-slate-500 mt-1 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Track and manage your wallet top-ups.
                    </p>
                </div>
                <Button onClick={() => setShowModal(true)} className="group border-primary-500/20">
                    <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
                    New Recharge
                </Button>
            </div>

            {/* Quick Stats Mock */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-white border-slate-100 group">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Recharged</p>
                            <h4 className="text-2xl font-black text-slate-900 mt-1">₹{(total * 500).toLocaleString()}</h4>
                        </div>
                        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:scale-110 transition-transform">
                            <TrendingUp className="w-5 h-5" />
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
                        <div className="p-3 bg-primary-50 text-primary-600 rounded-2xl group-hover:scale-110 transition-transform">
                            <History className="w-5 h-5" />
                        </div>
                    </div>
                </Card>
            </div>

            {/* Advanced Filters */}
            <Card className="p-6 border-slate-200 bg-white/50 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                        <Filter className="w-4 h-4 text-primary-600" />
                        <span>Filter Recharges</span>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-3 space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Order ID</label>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                                name="orderId"
                                value={filters.orderId}
                                onChange={handleFilterChange}
                                placeholder="REC..."
                                className="pl-10 !bg-white"
                            />
                        </div>
                    </div>
                    <div className="md:col-span-3 space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">UTR Number</label>
                        <Input
                            name="utrNumber"
                            value={filters.utrNumber}
                            onChange={handleFilterChange}
                            placeholder="Enter 12-digit UTR"
                            className="!bg-white"
                        />
                    </div>
                    <div className="md:col-span-4 space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date Range</label>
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
                    <div className="md:col-span-2 flex items-end gap-2">
                        <Button onClick={applyFilters} className="flex-1 bg-slate-900 hover:bg-slate-800 border-none text-white font-bold h-[46px]">
                            Search
                        </Button>
                        <Button variant="outline" onClick={resetFilters} className="px-4 h-[46px] border-slate-200 hover:bg-slate-50">
                            <RefreshCcw className="w-4 h-4 text-slate-500" />
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Status Tabs */}
            <div className="space-y-4">
                <div className="flex gap-1 p-1 bg-slate-100 rounded-2xl w-fit">
                    {['', 'pending', 'completed', 'rejected'].map((s) => (
                        <button
                            key={s}
                            onClick={() => { setStatus(s); setPage(1); }}
                            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 uppercase tracking-wider ${status === s
                                ? 'bg-white text-primary-600 border border-slate-200'
                                : 'text-slate-500 hover:text-slate-700 border border-transparent'
                                }`}
                        >
                            {s === '' ? 'All Status' : s}
                        </button>
                    ))}
                </div>

                <Card className="overflow-hidden p-0 border-slate-200">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100">
                                <tr>
                                    <th className="px-8 py-5">Ref / Order ID</th>
                                    <th className="px-8 py-5">UTR / Txn Info</th>
                                    <th className="px-8 py-5">Amount</th>
                                    <th className="px-8 py-5">Method</th>
                                    <th className="px-8 py-5">Status</th>
                                    <th className="px-8 py-5 text-right">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {loading ? (
                                    <tr><td colSpan="6" className="p-20 text-center"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full mx-auto"></div></td></tr>
                                ) : recharges.length === 0 ? (
                                    <tr><td colSpan="6" className="p-20 text-center text-slate-400 font-medium">No records matching your criteria.</td></tr>
                                ) : recharges.map((r) => (
                                    <tr key={r._id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2.5 bg-primary-50 text-primary-600 rounded-xl group-hover:bg-primary-600 group-hover:text-white border border-primary-100 transition-all">
                                                    <Zap className="w-4 h-4" />
                                                </div>
                                                <div className="text-sm font-bold text-slate-900">{r.orderId}</div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="text-xs font-mono text-slate-500 font-medium tracking-tighter bg-slate-100 px-2 py-1 rounded w-fit">{r.utrNumber}</div>
                                        </td>
                                        <td className="px-8 py-6 text-sm font-black text-slate-900">
                                            ₹{r.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-black uppercase tracking-widest">{r.paymentMethod}</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <StatusBadge status={r.status} />
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="text-xs font-bold text-slate-700">{new Date(r.createdAt).toLocaleDateString()}</div>
                                            <div className="text-[10px] text-slate-400 font-medium">{new Date(r.createdAt).toLocaleTimeString()}</div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="px-8 py-5 bg-slate-50/30 border-t border-slate-100 flex justify-between items-center">
                        <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
                            <span>TOTAL {total} RECORDS</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)} className="!p-2"><ChevronLeft size={16} /></Button>
                            <span className="text-xs font-black text-slate-900">{page} / {Math.ceil(total / limit) || 1}</span>
                            <Button variant="outline" size="sm" disabled={page >= Math.ceil(total / limit)} onClick={() => setPage(page + 1)} className="!p-2"><ChevronRight size={16} /></Button>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Recharge Modal */}
            <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="New Recharge Request">
                <form onSubmit={handleRechargeSubmit} className="space-y-6">
                    <div className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Amount to Recharge</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                                <Input
                                    type="number"
                                    placeholder="0.00"
                                    className="pl-8"
                                    value={form.amount}
                                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Transaction UTR / Ref Number</label>
                            <Input
                                placeholder="Enter 12 digit UTR number"
                                value={form.utrNumber}
                                onChange={(e) => setForm({ ...form, utrNumber: e.target.value })}
                                required
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Payment Method</label>
                            <select
                                className="w-full px-4 py-3 rounded-2xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary-500/10 transition-all text-sm font-bold outline-none"
                                value={form.paymentMethod}
                                onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                                required
                            >
                                <option value="UPI">UPI Transfer</option>
                                <option value="IMPS">Bank Transfer (IMPS/NEFT)</option>
                                <option value="QR">QR Scanner</option>
                            </select>
                        </div>
                    </div>

                    <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-3">
                        <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
                        <p className="text-xs text-amber-800 leading-relaxed font-medium">Please ensure the UTR number is correct. Incorrect details can lead to rejection or delay in wallet balance update.</p>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <Button type="submit" className="flex-1">Submit Verification</Button>
                        <Button type="button" variant="outline" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default RechargeModule;
