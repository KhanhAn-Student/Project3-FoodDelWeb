import React from 'react'
import "./Orders.css"
import { useState } from 'react'
import { toast } from "react-toastify"
import { useEffect } from 'react'
import axios from "axios"
import { assets } from "../../assets/assets"

const Orders = ({ url }) => {

  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState(null);

  const fetchAllOrders = async () => {
    const response = await axios.get(url + "/api/order/list");
    if (response.data.success) {
      setOrders(response.data.data);
      console.log(response.data.data);
    }
    else {
      toast.error("Error")
    }
  }

  const statusHandler = async (event, orderId) => {
    const response = await axios.post(url + "/api/order/status", {
      orderId,
      status: event.target.value
    })
    if (response.data.success) {
      await fetchAllOrders();
    }
  }

  const removeOrderHandler = (orderId) => {
    // Show confirmation modal instead of window.confirm
    setOrderToDelete(orderId);
    setShowConfirmModal(true);
  }

  const confirmDelete = async () => {
    try {
      const response = await axios.post(url + "/api/order/remove", { orderId: orderToDelete });
      if (response.data.success) {
        toast.success("Order deleted successfully");
        await fetchAllOrders();
      } else {
        toast.error("Failed to delete order");
      }
    } catch (error) {
      console.log(error);
      toast.error("Error deleting order");
    } finally {
      setShowConfirmModal(false);
      setOrderToDelete(null);
    }
  }

  const cancelDelete = () => {
    setShowConfirmModal(false);
    setOrderToDelete(null);
  }

  useEffect(() => {
    fetchAllOrders();
  }, [])

  const filteredOrders = orders.filter(order =>
    order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (order.address.firstName + " " + order.address.lastName).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className='order add'>
      <h3>Quản lý đơn hàng</h3>
      <div className='search-container'>
        <input
          type="text"
          placeholder="Tìm theo Mã đơn hoặc Tên khách..."
          className="search-bar"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <img src={assets.search_icon} alt="" />
      </div>
      <div className="order-list">
        {filteredOrders.length === 0 ? (
          <div className="order-empty-state">
            <p>Không tìm thấy đơn hàng phù hợp</p>
          </div>
        ) : (
          filteredOrders.map((order, index) => (
            <div key={index} className='order-item'>
              <img src={assets.parcel_icon} alt="" />
              <div>
                <p className='order-item-food'>
                  {order.items.map((item, index) => {
                    if (index === order.items.length - 1) {
                      return item.name + " x " + item.quantity
                    }
                    else {
                      return item.name + " x " + item.quantity + ", "
                    }
                  })}
                </p>
                <p className="order-item-name">{order.address.firstName + " " + order.address.lastName}</p>
                <div className="order-item-address">
                  <p>{order.address.street}</p>
                </div>
                <p className='order-item-phone'>{order.address.phone}</p>
              </div>
              <p>Món : {order.items.length}</p>
              <p>${order.amount}</p>
              <select onChange={(event) => statusHandler(event, order._id)} value={order.status} className='order-status'>
                <option value="Food Processing">Đang chế biến</option>
                <option value="Out for delivery">Đang giao hàng</option>
                <option value="Delivered">Đã giao</option>
              </select>
              <button
                onClick={() => removeOrderHandler(order._id)}
                className='order-delete-btn'
                title="Xóa đơn hàng"
              >
                Xóa
              </button>
            </div>
          )))}
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="confirm-modal-overlay">
          <div className="confirm-modal">
            <div className="confirm-modal-header">
              <h3>Xác Nhận Xóa Order</h3>
            </div>
            <div className="confirm-modal-body">
              <p>Bạn có chắc chắn muốn xóa order này không?</p>
              <p className="confirm-modal-warning">
                ⚠️ Hành động này không thể hoàn tác!
              </p>
              {orderToDelete && (
                <div className="confirm-modal-order-info">
                  <p><strong>Order ID:</strong> {orderToDelete}</p>
                </div>
              )}
            </div>
            <div className="confirm-modal-footer">
              <button
                onClick={cancelDelete}
                className="confirm-modal-cancel"
              >
                Hủy
              </button>
              <button
                onClick={confirmDelete}
                className="confirm-modal-confirm"
              >
                Xác Nhận Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Orders