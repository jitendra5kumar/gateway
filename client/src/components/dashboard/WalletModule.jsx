import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Key, Copy, Check, RefreshCw, Shield, Zap, Lock, Terminal } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';

const WalletModule = () => {
    const [tokens, setTokens] = useState([]);
    const [loadingTokens, setLoadingTokens] = useState(true);
    const [copied, setCopied] = useState(null);

    const fetchData = async () => {
        try {
            const tokenRes = await api.get('/wallet/token-history');
            setTokens(tokenRes.data);
        } catch (error) {
            console.error('Error fetching wallet data', error);
        } finally {
            setLoadingTokens(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const generateNewToken = async () => {
        try {
            const { data } = await api.post('/wallet/token');
            setTokens([data, ...tokens]);
        } catch (error) {
            alert('Failed to generate token');
        }
    };

    const copyToClipboard = (text, id) => {
        navigator.clipboard.writeText(text);
        setCopied(id);
        setTimeout(() => setCopied(null), 2000);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">API & Security</h2>
                    <p className="text-slate-500 mt-1 flex items-center gap-2">
                        <Terminal className="w-4 h-4" />
                        Manage your secure access tokens and integration keys.
                    </p>
                </div>
                <Button onClick={generateNewToken} className="border-primary-500/20">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    New API Token
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Info Card */}
                <div className="lg:col-span-4 space-y-6">
                    <Card className="bg-gradient-to-br from-primary-600 to-primary-700 text-white border-none p-8">
                        <div className="p-3 bg-white/10 rounded-2xl w-fit mb-6">
                            <Shield className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Security Guidelines</h3>
                        <p className="text-primary-100/80 text-sm leading-relaxed mb-6">
                            Never share your API tokens with anyone. Use these keys to authenticate your server-to-server requests and track transaction statuses.
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-xs font-bold text-white/90">
                                <Lock className="w-4 h-4" />
                                <span>256-BIT ENCRYPTION</span>
                            </div>
                            <div className="flex items-center gap-3 text-xs font-bold text-white/90">
                                <Zap className="w-4 h-4" />
                                <span>UNLIMITED CALLS</span>
                            </div>
                        </div>
                    </Card>

                    <Card className="border-slate-100 p-6">
                        <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                            Token Usage
                        </h4>
                        <div className="space-y-3">
                            <div className="flex justify-between text-xs font-medium">
                                <span className="text-slate-500">Active Tokens</span>
                                <span className="text-slate-900 font-bold">{tokens.filter(t => t.status === 'active').length}</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '60%' }}></div>
                            </div>
                            <p className="text-[10px] text-slate-400">Tokens are used to authenticate your PayGate integration.</p>
                        </div>
                    </Card>
                </div>

                {/* Tokens List */}
                <div className="lg:col-span-8">
                    <Card className="border-slate-200 p-0 overflow-hidden">
                        <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                            <h3 className="font-bold text-slate-900">Access History</h3>
                        </div>
                        <div className="divide-y divide-slate-50">
                            {loadingTokens ? (
                                <div className="p-20 text-center text-slate-400 font-medium">Scanning security vault...</div>
                            ) : tokens.length === 0 ? (
                                <div className="p-20 text-center space-y-4">
                                    <div className="p-4 bg-slate-50 rounded-full w-fit mx-auto text-slate-300">
                                        <Key className="w-12 h-12" />
                                    </div>
                                    <p className="text-slate-500 font-medium">No API tokens found.</p>
                                    <Button variant="outline" size="sm" onClick={generateNewToken}>Create Your First Token</Button>
                                </div>
                            ) : tokens.map(t => (
                                <div key={t._id} className="p-6 hover:bg-slate-50/50 transition-colors group">
                                    <div className="flex flex-col md:flex-row justify-between gap-4">
                                        <div className="flex-1 space-y-3">
                                            <div className="flex items-center gap-3">
                                                <StatusBadge status={t.status} />
                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Token ID: {t._id.slice(-6)}</span>
                                            </div>
                                            <div className="relative group/token">
                                                <div className="bg-slate-900 text-slate-300 p-4 rounded-xl font-mono text-xs break-all pr-12 leading-relaxed border border-white/10 shadow-inner">
                                                    {t.token}
                                                </div>
                                                <button
                                                    onClick={() => copyToClipboard(t.token, t._id)}
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-slate-800 text-white rounded-lg hover:bg-primary-600 transition-all opacity-100 md:opacity-0 md:group-hover/token:opacity-100"
                                                >
                                                    {copied === t._id ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                                                </button>
                                            </div>
                                        </div>
                                        <div className="md:text-right space-y-1 self-center">
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expires On</p>
                                            <p className="text-sm font-black text-slate-900">{new Date(t.expiresAt).toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default WalletModule;
