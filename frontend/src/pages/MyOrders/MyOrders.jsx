import React, { useContext, useEffect, useState } from 'react'
import './MyOrders.css'
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { assets } from '../../assets/assets';
import { useNavigate } from 'react-router-dom';

const MyOrders = () => {

    const { url, token } = useContext(StoreContext);
    const [data, setData] = useState([]);
    const navigate = useNavigate();

    const fetchOrders = async () => {
        const response = await axios.post(url + "/api/order/userorders", {}, { headers: { token } });
        setData(response.data.data);
    }

    const trackOrder = async (orderId) => {
        try {
            // Fetch latest orders from server
            const response = await axios.post(url + "/api/order/userorders", {}, { headers: { token } });
            const latestOrders = response.data.data;

            // Find the specific order that was clicked
            const updatedOrder = latestOrders.find(order => order._id === orderId);

            if (updatedOrder) {
                // Update only the specific order in the state
                setData(prevData =>
                    prevData.map(order =>
                        order._id === orderId ? updatedOrder : order
                    )
                );
            }
        } catch (error) {
            console.error("Error tracking order:", error);
        }
    }

    useEffect(() => {
        if (token) {
            fetchOrders();
        }
    }, [token])

    const statusTranslations = {
        "Food Processing": "Đang chế biến",
        "Out for delivery": "Đang giao hàng",
        "Delivered": "Đã giao"
    };

    return (
        <div className='my-orders'>
            <h2>Đơn hàng của tôi</h2>
            {data.length === 0 ? (
                <div className="my-orders-empty">
                    <div className="my-orders-empty-icon">📦</div>
                    <h3>Chưa có đơn hàng</h3>
                    <p>Bạn chưa có đơn hàng nào. Hãy đặt món ngay!</p>
                    <button onClick={() => navigate('/')}>Khám phá thực đơn</button>
                </div>
            ) : (
                <div className="container">
                    {data.map((order, index) => {
                        return (
                            <div key={index} className='my-orders-order'>
                                <img src={assets.parcel_icon} alt="" />
                                <p>{order.items.map((item, index) => {
                                    if (index === order.items.length - 1) {
                                        return item.name + " x " + item.quantity
                                    }
                                    else {
                                        return item.name + " x " + item.quantity + ", "
                                    }
                                })}</p>
                                <p>{order.amount.toLocaleString('vi-VN')} đ</p>
                                <p>Món: {order.items.length}</p>
                                <p><span>&#x25cf;</span> <b>{statusTranslations[order.status] || order.status}</b></p>
                                <button onClick={() => trackOrder(order._id)}>Theo dõi đơn hàng</button>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

export default MyOrders
