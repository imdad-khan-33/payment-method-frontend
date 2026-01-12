import React, { useState } from 'react';
import {
    PaymentElement,
    useStripe,
    useElements
} from '@stripe/react-stripe-js';
import { ArrowLeft, Lock, ShieldCheck, CreditCard } from 'lucide-react';

const CheckoutForm = ({ product, clientSecret, onCancel, onSuccess }) => {
    const stripe = useStripe();
    const elements = useElements();

    const [message, setMessage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) return;

        setIsLoading(true);

        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            redirect: 'if_required',
            confirmParams: {
                return_url: window.location.origin,
            },
        });

        if (error) {
            if (error.type === "card_error" || error.type === "validation_error") {
                setMessage(error.message);
            } else {
                setMessage("An unexpected error occurred.");
            }
        } else if (paymentIntent && paymentIntent.status === 'succeeded') {
            onSuccess();
        }

        setIsLoading(false);
    };

    return (
        <div className="max-w-[1200px] mx-auto p-4 md:p-12 lg:p-20 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start font-sans">
            {/* Selection Summary (Left) */}
            <div className="flex flex-col space-y-12 lg:sticky lg:top-20">
                <div className="space-y-6">
                    <button
                        onClick={onCancel}
                        className="group flex items-center gap-3 text-gray-400 hover:text-black transition-all font-bold text-sm uppercase tracking-[0.2em]"
                    >
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        Back to store
                    </button>

                    <div className="space-y-4">
                        <h2 className="text-gray-400 text-sm font-black uppercase tracking-[0.3em]">{product.category}</h2>
                        <h1 className="text-6xl font-black text-gray-900 tracking-tighter leading-none">{product.name}</h1>
                        <p className="text-xl text-gray-500 font-medium max-w-md">{product.description}</p>
                    </div>
                </div>

                <div className="relative group">
                    <div className="absolute inset-0 bg-blue-100 blur-3xl rounded-full scale-75 opacity-20 group-hover:opacity-40 transition-opacity" />
                    <div className="relative rounded-[3rem] overflow-hidden bg-gray-50 shadow-2xl border border-gray-100 aspect-square">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-100">
                    <div>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Total Price</p>
                        <p className="text-4xl font-black text-gray-900">${product.price}.00</p>
                    </div>
                    <div className="flex flex-col justify-end items-end">
                        <div className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-2 rounded-2xl font-bold text-xs uppercase tracking-widest">
                            <ShieldCheck size={16} />
                            Guaranteed
                        </div>
                    </div>
                </div>
            </div>

            {/* Payment Form (Right) */}
            <div className="bg-white p-8 md:p-12 rounded-[3.5rem] shadow-[0_50px_100px_rgba(0,0,0,0.08)] border border-gray-100">
                <div className="mb-12">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-black rounded-xl flex items-center justify-center text-white font-black text-xs">P</div>
                        <h3 className="text-2xl font-black tracking-tight text-gray-900">Checkout Portal</h3>
                    </div>
                    <p className="text-gray-400 font-medium">Verify your details and choose a payment method.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between ml-1 font-bold text-xs uppercase tracking-widest text-gray-400">
                            <label>Email Address</label>
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                        </div>
                        <input
                            type="email"
                            placeholder="name@email.com"
                            className="w-full bg-gray-50/50 border border-gray-100 p-5 rounded-3xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                            required
                        />
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-2 ml-1 font-bold text-xs uppercase tracking-widest text-gray-400">
                            <CreditCard size={14} />
                            <label>Card Information</label>
                        </div>
                        <div className="bg-gray-50/50 border border-gray-100 p-6 rounded-[2rem] shadow-inner">
                            <PaymentElement id="payment-element" />
                        </div>
                    </div>

                    <div className="flex items-center gap-4 bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
                        <input
                            type="checkbox"
                            id="save-info"
                            className="w-5 h-5 rounded-lg border-gray-200 text-black focus:ring-black cursor-pointer"
                        />
                        <label htmlFor="save-info" className="text-xs text-gray-500 font-bold uppercase tracking-widest cursor-pointer">
                            Save for faster checkout
                        </label>
                    </div>

                    <button
                        disabled={isLoading || !stripe || !elements}
                        className="w-full bg-black hover:bg-blue-600 disabled:bg-gray-200 text-white py-6 rounded-3xl font-black text-lg transition-all shadow-2xl hover:shadow-blue-200 active:scale-[0.98] flex items-center justify-center gap-4 uppercase tracking-widest group"
                    >
                        {isLoading ? (
                            <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                <Lock size={20} className="group-hover:animate-bounce" />
                                Proceed to Pay
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-12 pt-8 border-t border-gray-50 space-y-4">
                    <div className="flex items-center gap-4 text-xs font-black text-gray-300 uppercase tracking-[0.2em] justify-center">
                        <span>Apple Pay</span>
                        <div className="w-1 h-1 rounded-full bg-gray-200" />
                        <span>Google Pay</span>
                        <div className="w-1 h-1 rounded-full bg-gray-200" />
                        <span>Stripe</span>
                    </div>
                    <p className="text-[10px] text-gray-400 text-center uppercase tracking-widest font-bold">
                        Encrypted & Secure Transaction
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CheckoutForm;
