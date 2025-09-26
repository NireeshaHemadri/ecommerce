import React, { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

export default function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();

  const [shippingAddress, setShippingAddress] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });

  const handleChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const cardElement = elements.getElement(CardElement);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
      billing_details: {
        address: {
          line1: shippingAddress.address,
          city: shippingAddress.city,
          postal_code: shippingAddress.postalCode,
          country: shippingAddress.country,
        },
      },
    });

    if (error) {
      console.error(error);
    } else {
      console.log('✅ PaymentMethod created:', paymentMethod);
      // send paymentMethod.id + shippingAddress to your backend
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-4 bg-gradient-to-br from-peach-50 via-mint-50 to-champagne-50 rounded-2xl shadow-xl max-w-lg mx-auto">
      
      {/* Shipping form */}
      <div className="p-4 rounded-xl shadow-md bg-white">
        <h3 className="font-bold text-lg text-rose-700 mb-3">Shipping Address</h3>
        <input
          type="text"
          name="address"
          placeholder="Street Address"
          value={shippingAddress.address}
          onChange={handleChange}
          className="w-full border-2 border-peach-200 p-2 rounded-md mb-2 focus:ring-2 focus:ring-mint-200 transition"
          required
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          value={shippingAddress.city}
          onChange={handleChange}
          className="w-full border-2 border-peach-200 p-2 rounded-md mb-2 focus:ring-2 focus:ring-mint-200 transition"
          required
        />
        <input
          type="text"
          name="postalCode"
          placeholder="Postal Code"
          value={shippingAddress.postalCode}
          onChange={handleChange}
          className="w-full border-2 border-peach-200 p-2 rounded-md mb-2 focus:ring-2 focus:ring-mint-200 transition"
          required
        />
        <input
          type="text"
          name="country"
          placeholder="Country (e.g. US)"
          value={shippingAddress.country}
          onChange={handleChange}
          className="w-full border-2 border-peach-200 p-2 rounded-md focus:ring-2 focus:ring-mint-200 transition"
          required
        />
      </div>

      {/* Stripe card input */}
      <div className="p-3 rounded-xl shadow-inner bg-white border-2 border-champagne-200">
        <CardElement options={{ hidePostalCode: true }} />
      </div>

      <button
        type="submit"
        disabled={!stripe}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-400 via-peach-300 to-mint-300 text-white font-semibold shadow-lg hover:scale-105 transform transition-all duration-200"
      >
        Pay
      </button>
    </form>
  );
}
