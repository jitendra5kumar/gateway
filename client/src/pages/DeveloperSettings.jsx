import { useState } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { Copy, Eye, EyeOff, Key, Terminal, Code } from 'lucide-react';
import Card from '../components/ui/Card';

const DeveloperSettings = () => {
    const { user } = useAuth();
    const [showSecret, setShowSecret] = useState(false);

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        // Could replace with a toast
        alert('Copied to clipboard!');
    };

    if (!user) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full"></div></div>;

    const KeyRow = ({ label, value, isSecret }) => (
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-primary-200 transition-colors">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <span className="text-sm font-medium text-slate-500 min-w-[100px]">{label}</span>
                <div className="flex-1 w-full flex items-center gap-2">
                    <code className="flex-1 bg-white px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono text-slate-700 overflow-x-auto whitespace-nowrap">
                        {isSecret && !showSecret ? 'sk_live_************************' : value}
                    </code>
                    {isSecret && (
                        <button
                            onClick={() => setShowSecret(!showSecret)}
                            className="p-2 text-slate-400 hover:text-primary-600 hover:bg-white rounded-lg transition-all"
                        >
                            {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    )}
                    <button
                        onClick={() => copyToClipboard(value)}
                        className="p-2 text-slate-400 hover:text-primary-600 hover:bg-white rounded-lg transition-all"
                    >
                        <Copy className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
            <Navbar />
            <div className="max-w-4xl mx-auto space-y-8">

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Developer Settings</h1>
                    <p className="text-slate-500 mt-1">Manage your API keys and integration settings.</p>
                </div>

                <Card>
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-primary-100 rounded-lg">
                            <Key className="w-5 h-5 text-primary-600" />
                        </div>
                        <h2 className="text-lg font-bold text-slate-900">API Credentials</h2>
                    </div>

                    <div className="space-y-4">
                        <KeyRow label="Merchant ID" value={user.merchantId} />
                        <KeyRow label="Public Key" value={user.publicKey} />
                        <KeyRow label="Secret Key" value={user.secretKey} isSecret={true} />
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-slate-100 rounded-lg">
                            <Terminal className="w-5 h-5 text-slate-600" />
                        </div>
                        <h2 className="text-lg font-bold text-slate-900">Quick Integration</h2>
                    </div>

                    <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-700 ring-1 ring-white/10">
                        <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/5">
                            <span className="text-xs font-medium text-slate-400 flex items-center gap-2">
                                <Code className="w-3 h-3" /> create_order.js
                            </span>
                            <div className="flex space-x-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/20 text-rose-500" />
                                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/20 text-amber-500" />
                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/20 text-emerald-500" />
                            </div>
                        </div>
                        <div className="p-6 overflow-x-auto">
                            <pre className="text-sm font-mono text-slate-300 leading-relaxed">
                                {`const axios = require('axios');

const createOrder = async () => {
    try {
        const { data } = await axios.post(
            '${window.location.origin}/api/gateway/order',
            {
                amount: 1000, // ₹10.00
                currency: 'inr',
                description: 'Test Order'
            },
            {
                headers: { 
                    'x-api-key': '${user.secretKey}' 
                }
            }
        );
        console.log('Payment URL:', data.paymentUrl);
    } catch (error) {
        console.error('Order creation failed:', error.message);
    }
};`}
                            </pre>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default DeveloperSettings;
