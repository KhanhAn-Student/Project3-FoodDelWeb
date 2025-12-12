import React from 'react'
import './Header.css'
const Header = ({ scrollToMenu }) => {
  return (
    <div className='header'>
      <div className="header-contents">
        <h2>Đặt món ăn yêu thích của bạn ngay tại đây</h2>
        <p>Món ngon giao tận cửa. Trải nghiệm ẩm thực tuyệt vời từ những nhà hàng hàng đầu. Nhanh chóng, tươi ngon và luôn nóng hổi - chúng tôi đảm bảo sự hài lòng trong từng miếng ăn. Đặt ngay để nhận ưu đãi cho đơn hàng đầu tiên!</p>
        <button onClick={scrollToMenu}>Xem Thực Đơn</button>
      </div>
    </div>
  )
}

export default Header