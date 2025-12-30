import { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import api from '../utils/api';

// Replace with your publishable key
const stripePromise = loadStripe('pk_test_placeholder_key_replace_me');

const CheckoutForm = ({ amount, currency, onSuccess }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [message, setMessage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) return;

        setIsLoading(true);

        const { error } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: `${window.location.origin}/dashboard`,
            },
            redirect: 'if_required'
        });

        if (error) {
            setMessage(error.message);
        } else {
            setMessage('Payment Succeeded!');
            if (onSuccess) onSuccess();
        }

        setIsLoading(false);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <PaymentElement />
            <button
                disabled={isLoading || !stripe || !elements}
                id="submit"
                className="w-full flex justify-center py-2 px-4 border border-slate-200 rounded-md text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400 font-bold transition-all active:scale-95"
            >
                {isLoading ? 'Processing...' : `Pay ${(amount / 100).toFixed(2)} ${currency.toUpperCase()}`}
            </button>
            {message && <div className="text-sm text-red-600 mt-2">{message}</div>}
        </form>
    );
};

const StripeWrapper = ({ amount, currency }) => {
    const [clientSecret, setClientSecret] = useState('');

    useEffect(() => {
        // Create PaymentIntent as soon as the component loads
        api.post('/payment/stripe/create-intent', { amount, currency })
            .then((res) => {
                setClientSecret(res.data.clientSecret);
            })
            .catch((err) => console.error(err));
    }, [amount, currency]);

    const appearance = {
        theme: 'stripe',
    };

    const options = {
        clientSecret,
        appearance,
    };

    return (
        <div className="w-full">
            {clientSecret ? (
                <Elements options={options} stripe={stripePromise}>
                    <CheckoutForm amount={amount} currency={currency} />
                </Elements>
            ) : (
                <div className="text-center">Loading Stripe...</div>
            )}
        </div>
    );
};

export default StripeWrapper;
