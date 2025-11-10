import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTitle } from '../../Hooks/useTitle';
import OrderSuccess from './Components/OrderSuccess';
import OrderFail from './Components/OrderFail';

const OrderPage = () => {
    useTitle("Order Summary");
    const navigate = useNavigate();
    const location = useLocation();
    const state = location.state;

    useEffect(() => {
        if (!state) {
            navigate("/products", { replace: true });
        }
    }, [state, navigate]);

    if (!state) {
        return null;
    }

    const { status = false, orderData = null, message } = state;

    return (
        <main>
            {status ? (
                <OrderSuccess orderData={orderData} />
            ) : (
                <OrderFail message={message} />
            )}
        </main>
    );
};

export default OrderPage;
