import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';
import { Smartphone, RefreshCcw, Lock, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';

const HostedPayment = () => {
    const { orderId } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [method, setMethod] = useState('upi_collect');

    const [vpa, setVpa] = useState('');
    const [qrString, setQrString] = useState('');
    const [processing, setProcessing] = useState(false);
    const [status, setStatus] = useState(null); // success | error | null

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const { data } = await api.get(`/public/order/${orderId}`);
                setOrder(data);
            } catch (err) {
                setStatus('error');
            } finally {
                setLoading(false);
            }
        };
        fetchOrder();
    }, [orderId]);

    const handlePayment = async (e) => {
        e.preventDefault();
        setProcessing(true);
        setStatus(null);
        try {
            const { data } = await api.post('/public/pay', {
                orderId,
                method,
                vpa: method === 'upi_collect' ? vpa : undefined
            });

            if (method === 'upi_collect') {
                setStatus('success');
            } else {
                setQrString(data.qrString);
            }
        } catch (err) {
            setStatus('error');
            alert('Payment Failed: ' + (err.response?.data?.message || 'Unknown Error'));
        } finally {
            if (method === 'upi_collect') setProcessing(false);
        }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
        </div>
    );

    if (status === 'success' && method === 'upi_collect') return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
            <Card className="text-center max-w-sm w-full animate-fade-in">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-emerald-600" />
                </div>
                <h1 className="text-2xl font-bold text-slate-900">Payment Initiated</h1>
                <p className="text-slate-500 mt-2">Please authorize the request on your UPI app.</p>
                <div className="mt-8 p-4 bg-slate-50 rounded-xl text-sm border border-slate-100">
                    <p className="font-medium text-slate-900">Do not hit back or refresh</p>
                </div>
            </Card>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
            {/* Background Mesh */}
            <div className="fixed inset-0 pointer-events-none opacity-50 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-200 via-slate-100 to-slate-100"></div>

            <div className="max-w-md w-full relative z-10">
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center space-x-2 text-slate-400 mb-4 opacity-75">
                        <Lock className="w-4 h-4" />
                        <span className="text-xs font-medium uppercase tracking-widest">Secure Checkout</span>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden ring-1 ring-black/5">
                    {/* Header */}
                    <div className="bg-slate-900 p-8 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-1/2 -translate-y-1/2">
                            <div className="w-32 h-32 rounded-full border-[12px] border-white"></div>
                        </div>

                        <div className="relative z-10">
                            <p className="text-slate-400 text-sm font-medium mb-1">Paying to</p>
                            <h3 className="text-lg font-semibold text-white">{order?.merchantName || 'Merchant'}</h3>
                            <div className="mt-6">
                                <span className="text-3xl font-bold">{(order?.amount / 100).toFixed(2)}</span>
                                <span className="text-lg font-medium text-slate-400 ml-1">{order?.currency?.toUpperCase()}</span>
                            </div>
                        </div>
                    </div>

                    <div className="p-8">
                        {/* Tabs */}
                        <div className="flex bg-slate-100 p-1 rounded-xl mb-8">
                            <button
                                onClick={() => { setMethod('upi_collect'); setQrString(''); }}
                                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center ${method === 'upi_collect'
                                    ? 'bg-white text-slate-900 border border-slate-200'
                                    : 'text-slate-500 hover:text-slate-700'
                                    }`}
                            >
                                <Smartphone className="w-4 h-4 mr-2" />
                                UPI ID
                            </button>
                            <button
                                onClick={() => { setMethod('qr_generate'); }}
                                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center ${method === 'qr_generate'
                                    ? 'bg-white text-slate-900 border border-slate-200'
                                    : 'text-slate-500 hover:text-slate-700'
                                    }`}
                            >
                                <RefreshCcw className="w-4 h-4 mr-2" />
                                Scan QR
                            </button>
                        </div>

                        <form onSubmit={handlePayment} className="space-y-6">
                            {method === 'upi_collect' ? (
                                <div className="space-y-4">
                                    <Input
                                        label="Enter UPI VPA"
                                        value={vpa}
                                        onChange={e => setVpa(e.target.value)}
                                        placeholder="username@okaxis"
                                        required
                                        autoFocus
                                    />
                                    <p className="text-xs text-slate-500 text-center">
                                        We'll request money from this VPA.
                                    </p>
                                </div>
                            ) : (
                                <div className="text-center py-4">
                                    {qrString ? (
                                        <div className="flex flex-col items-center space-y-4">
                                            <div className="p-4 bg-white rounded-xl border border-slate-200">
                                                {/* In real app, render QR code here */}
                                                <div className="w-48 h-48 bg-slate-900 flex items-center justify-center text-white rounded-lg">
                                                    QR Placeholder
                                                </div>
                                            </div>
                                            <p className="text-sm font-medium text-slate-600">Scan with any UPI app</p>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-8 text-slate-400 space-y-4">
                                            <RefreshCcw className="w-12 h-12 stroke-1" />
                                            <p className="text-sm">Click below to generate QR</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {!qrString && (
                                <Button type="submit" isLoading={processing} className="w-full">
                                    {method === 'upi_collect' ? 'Verify & Pay' : 'Generate QR Code'}
                                </Button>
                            )}
                        </form>
                    </div>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-xs text-slate-400">
                        Powered by <span className="font-bold text-slate-600">PayGate</span> &bull; Secure Payments
                    </p>
                </div>
            </div>
        </div>
    );
};

export default HostedPayment;
