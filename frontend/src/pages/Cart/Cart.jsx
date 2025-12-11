import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext.jsx'
import { useNavigate } from 'react-router-dom';
const Cart = () => {

  const { cartItems, food_list, removeFromCart, getTotalCartAmount, url, token, setShowLogin } = useContext(StoreContext);
  const navigate = useNavigate();

  return (
    <div className="cart">
      {getTotalCartAmount() === 0 ? (
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <h2>Giỏ hàng trống</h2>
          <p>Bạn chưa có sản phẩm nào trong giỏ hàng.</p>
          <button onClick={() => navigate('/')}>Khám phá thực đơn</button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            <div className="cart-items-title">
              <p>Món</p>
              <p>Tên</p>
              <p>Giá</p>
              <p>Số lượng</p>
              <p>Tổng</p>
              <p>Xóa</p>
            </div>
            <br />
            <hr />
            {food_list.map((item, index) => {
              if (cartItems[item._id] > 0) {
                return (

                  <div >
                    <div className='cart-items-title cart-items-item'>
                      <img src={url + "/images/" + item.image} alt="" />
                      <p>{item.name}</p>
                      <p>{item.price.toLocaleString('vi-VN')} đ</p>
                      <p>{cartItems[item._id]}</p>
                      <p>{(item.price * cartItems[item._id]).toLocaleString('vi-VN')} đ</p>
                      <p onClick={() => removeFromCart(item._id)} className='cross'>x</p>
                    </div>
                    <hr />
                  </div>

                )
              }
            })}
          </div>
          <div className="cart-bottom">
            <div className="cart-total">
              <h2>Tổng giỏ hàng</h2>
              <div>
                <div className="cart-total-details">
                  <p>Tạm tính</p>
                  <p>{getTotalCartAmount().toLocaleString('vi-VN')} đ</p>
                </div>
                <hr />
                <div className="cart-total-details">
                  <p>Phí giao hàng</p>
                  <p>{getTotalCartAmount() === 0 ? 0 : (30000).toLocaleString('vi-VN')} đ</p>
                </div>
                <hr />
                <div className="cart-total-details">
                  <h3>Tổng cộng</h3>
                  <h3>{getTotalCartAmount() === 0 ? 0 : (getTotalCartAmount() + 30000).toLocaleString('vi-VN')} đ</h3>
                </div>
              </div>
              {!token ? (
                <button onClick={() => setShowLogin(true)}>Đăng nhập để thanh toán</button>
              ) : (
                <button onClick={() => navigate('/order')}>Tiến hành thanh toán</button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart