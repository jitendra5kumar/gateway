import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../utils/api';
import { Smartphone, RefreshCcw, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Checkout = () => {
    const navigate = useNavigate();
    const [amount, setAmount] = useState(500);
    const [currency, setCurrency] = useState('inr');
    const [method, setMethod] = useState('upi_collect');
    const [vpa, setVpa] = useState('');
    const [loading, setLoading] = useState(false);
    const [qrString, setQrString] = useState('');
    const [status, setStatus] = useState(null);

    // Mock Polling for QR
    useEffect(() => {
        let interval;
        if (method === 'qr_generate' && qrString && !status?.type === 'success') {
            interval = setInterval(async () => {
                if (Math.random() > 0.8) {
                    clearInterval(interval);
                    setStatus({ type: 'success', message: 'Payment Received!' });
                    setTimeout(() => navigate('/dashboard'), 2000);
                }
            }, 2000);
        }
        return () => clearInterval(interval);
    }, [qrString, method, status, navigate]);

    const handlePayment = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);
        setQrString('');

        try {
            const { data } = await api.post('/payment/process', {
                amount,
                currency,
                method,
                vpa: method === 'upi_collect' ? vpa : undefined
            });

            if (method === 'upi_collect') {
                setStatus({ type: 'success', message: 'Payment Request Sent & Approved!' });
                setTimeout(() => navigate('/dashboard'), 3000);
            } else {
                setQrString(data.qrString);
            }
        } catch (error) {
            setStatus({ type: 'error', message: error.response?.data?.message || 'Transaction Failed' });
        } finally {
            if (method === 'upi_collect') setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
            <Navbar />

            <div className="max-w-4xl mx-auto mt-8">
                <div className="grid md:grid-cols-5 gap-8">
                    {/* Left Side: Order Summary */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="p-6 rounded-2xl bg-gradient-to-br from-primary-900 to-primary-800 text-white border border-primary-700/50 transform rotate-1">
                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <p className="text-primary-200 text-sm font-medium">Total Amount</p>
                                    <h2 className="text-4xl font-bold mt-1">₹{(amount / 100).toFixed(2)}</h2>
                                </div>
                                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                                    <ShieldCheck className="w-6 h-6 text-primary-200" />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between text-sm text-primary-200 border-b border-white/10 pb-4">
                                    <span>Order ID</span>
                                    <span className="font-mono text-white">#ORD-{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                                </div>
                                <div className="flex justify-between text-sm text-primary-200">
                                    <span>Merchant</span>
                                    <span className="text-white font-medium">JK Store</span>
                                </div>
                            </div>
                        </div>

                        <div className="glass rounded-2xl p-6">
                            <h3 className="font-semibold text-slate-900 mb-2">Secure Payment</h3>
                            <p className="text-sm text-slate-500">Your transaction is secured with 256-bit SSL encryption.</p>
                        </div>
                    </div>

                    {/* Right Side: Payment Methods */}
                    <div className="md:col-span-3">
                        <Card className="h-full">
                            <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl mb-8">
                                <button
                                    onClick={() => { setMethod('upi_collect'); setStatus(null); setQrString(''); }}
                                    className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center ${method === 'upi_collect'
                                        ? 'bg-white text-primary-700 border border-slate-200'
                                        : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                >
                                    <Smartphone className="w-4 h-4 mr-2" />
                                    UPI ID
                                </button>
                                <button
                                    onClick={() => { setMethod('qr_generate'); setStatus(null); }}
                                    className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center ${method === 'qr_generate'
                                        ? 'bg-white text-primary-700 border border-slate-200'
                                        : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                >
                                    <RefreshCcw className="w-4 h-4 mr-2" />
                                    Scan QR
                                </button>
                            </div>

                            <form onSubmit={handlePayment} className="space-y-6">
                                {status && (
                                    <div className={`p-4 rounded-xl flex items-center ${status.type === 'success'
                                        ? 'bg-green-50 text-green-700 border border-green-200'
                                        : 'bg-red-50 text-red-700 border border-red-200'
                                        }`}>
                                        {status.type === 'success' ? <ShieldCheck className="w-5 h-5 mr-2" /> : null}
                                        {status.message}
                                    </div>
                                )}

                                {method === 'upi_collect' ? (
                                    <div className="space-y-6 animate-fade-in">
                                        <Input
                                            label="Enter UPI ID"
                                            value={vpa}
                                            onChange={(e) => setVpa(e.target.value)}
                                            placeholder="username@bank"
                                            required
                                        />

                                        <div className="flex flex-col space-y-3">
                                            <Button type="submit" isLoading={loading} className="w-full">
                                                Verify & Pay <ArrowRight className="w-4 h-4 ml-2" />
                                            </Button>
                                            <p className="text-xs text-center text-slate-500">
                                                You will receive a payment request on your UPI app
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-center py-8 animate-fade-in">
                                        {qrString ? (
                                            <div className="flex flex-col items-center space-y-6">
                                                <div className="p-4 bg-white rounded-2xl border border-slate-200">
                                                    {/* In a real app, use a QR code library like qrcode.react */}
                                                    <div className="w-48 h-48 bg-slate-900 flex items-center justify-center text-white">
                                                        QR Code Placeholder
                                                    </div>
                                                </div>

                                                <div className="flex items-center space-x-2 text-sm text-primary-600 font-medium">
                                                    <Loader2 className="w-4 h-4 animate-spin" />
                                                    <span>Waiting for payment...</span>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="space-y-6">
                                                <div className="w-32 h-32 mx-auto bg-slate-50 rounded-full flex items-center justify-center border-2 border-dashed border-slate-200">
                                                    <RefreshCcw className="w-10 h-10 text-slate-300" />
                                                </div>
                                                <Button type="submit" isLoading={loading} className="w-full">
                                                    Generate QR Code
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </form>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
