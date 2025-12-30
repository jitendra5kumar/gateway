import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Modal from '../ui/Modal';
import { Building2, Plus, Pencil, Trash2, CheckCircle, Smartphone } from 'lucide-react';

const BankManagement = () => {
    const [banks, setBanks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingBank, setEditingBank] = useState(null);
    const [formData, setFormData] = useState({
        bankName: '',
        accountHolderName: '',
        accountNumber: '',
        ifscCode: '',
        upiId: '',
        isDefault: false
    });

    const fetchBanks = async () => {
        try {
            const { data } = await api.get('/bank');
            setBanks(data);
        } catch (error) {
            console.error('Error fetching banks', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBanks();
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingBank) {
                await api.put(`/bank/${editingBank._id}`, formData);
            } else {
                await api.post('/bank', formData);
            }
            setShowForm(false);
            setEditingBank(null);
            setFormData({
                bankName: '',
                accountHolderName: '',
                accountNumber: '',
                ifscCode: '',
                upiId: '',
                isDefault: false
            });
            fetchBanks();
        } catch (error) {
            alert('Failed to save bank');
        }
    };

    const handleEdit = (bank) => {
        setEditingBank(bank);
        setFormData({
            bankName: bank.bankName,
            accountHolderName: bank.accountHolderName,
            accountNumber: bank.accountNumber,
            ifscCode: bank.ifscCode,
            upiId: bank.upiId || '',
            isDefault: bank.isDefault
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this bank?')) return;
        try {
            await api.delete(`/bank/${id}`);
            fetchBanks();
        } catch (error) {
            alert('Failed to delete bank');
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-900">Bank Accounts</h2>
                <Button onClick={() => { setShowForm(true); setEditingBank(null); }}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Bank
                </Button>
            </div>

            <Modal
                isOpen={showForm}
                onClose={() => setShowForm(false)}
                title={editingBank ? 'Edit Bank Account' : 'Add Bank Account'}
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-500 uppercase">Bank Name</label>
                            <Input name="bankName" value={formData.bankName} onChange={handleChange} placeholder="e.g. HDFC Bank" required />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-500 uppercase">Account Holder Name</label>
                            <Input name="accountHolderName" value={formData.accountHolderName} onChange={handleChange} placeholder="Full Name" required />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-500 uppercase">Account Number</label>
                            <Input name="accountNumber" value={formData.accountNumber} onChange={handleChange} placeholder="Enter Account Number" required />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-500 uppercase">IFSC Code</label>
                            <Input name="ifscCode" value={formData.ifscCode} onChange={handleChange} placeholder="HDFC0001234" required />
                        </div>
                        <div className="space-y-1 md:col-span-2">
                            <label className="text-xs font-semibold text-slate-500 uppercase">UPI ID (Optional)</label>
                            <Input name="upiId" value={formData.upiId} onChange={handleChange} placeholder="e.g. user@okaxis" />
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <input type="checkbox" name="isDefault" id="isDefault" checked={formData.isDefault} onChange={handleChange} className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                        <label htmlFor="isDefault" className="text-sm text-slate-600">Set as default withdrawal bank</label>
                    </div>
                    <div className="flex gap-4 pt-4">
                        <Button type="submit" className="flex-1">{editingBank ? 'Update Bank' : 'Save Bank'}</Button>
                        <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="flex-1">Cancel</Button>
                    </div>
                </form>
            </Modal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    <div className="col-span-full text-center py-12 text-slate-500">Loading banks...</div>
                ) : banks.length === 0 ? (
                    <div className="col-span-full text-center py-20 border-2 border-dashed border-slate-200 rounded-3xl">
                        <Building2 className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                        <h3 className="text-lg font-bold text-slate-900">No banks added</h3>
                        <p className="text-slate-500">Add a bank account to receive withdrawals.</p>
                    </div>
                ) : banks.map(bank => (
                    <Card key={bank._id} className={`group hover:border-primary-500/30 transition-all duration-300 ${bank.isDefault ? 'border-primary-500/40 ring-4 ring-primary-500/5' : ''}`}>
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-3 bg-slate-50 rounded-2xl">
                                <Building2 className="w-6 h-6 text-slate-600" />
                            </div>
                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => handleEdit(bank)} className="p-2 hover:bg-primary-50 text-slate-400 hover:text-primary-600 rounded-lg transition-colors">
                                    <Pencil className="w-4 h-4" />
                                </button>
                                <button onClick={() => handleDelete(bank._id)} className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-colors">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        <div className="space-y-1">
                            {bank.isDefault && (
                                <div className="flex items-center gap-1.5 text-xs font-bold text-primary-600 uppercase tracking-wider mb-2">
                                    <CheckCircle className="w-3.5 h-3.5" />
                                    Default Account
                                </div>
                            )}
                            <h3 className="text-lg font-bold text-slate-900">{bank.bankName}</h3>
                            <p className="text-sm font-medium text-slate-500">{bank.accountHolderName}</p>
                            <div className="pt-4 space-y-2">
                                <p className="text-xs font-mono text-slate-400">A/C: {bank.accountNumber}</p>
                                <p className="text-xs font-mono text-slate-400">IFSC: {bank.ifscCode}</p>
                                {bank.upiId && <p className="text-xs font-mono text-slate-400 flex items-center gap-1"><Smartphone className="w-3 h-3" /> {bank.upiId}</p>}
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default BankManagement;
