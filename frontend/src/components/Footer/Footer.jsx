import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
    return (
        <div className='footer' id='footer'>
            <div className="footer-content">
                <div className="footer-content-left">
                    <img src={assets.logo} />
                    <p>Food-Del mang đến trải nghiệm giao đồ ăn tuyệt vời nhất. Từ công thức chuẩn vị đến giao hàng siêu tốc, chúng tôi đảm bảo mỗi bữa ăn đều tươi ngon khi đến tay bạn.</p>
                    <div className="footer-social-icons">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                            <path d="M9.19795 21.5H13.198V13.4901H16.8021L17.198 9.50977H13.198V7.5C13.198 6.94772 13.6457 6.5 14.198 6.5H17.198V2.5H14.198C11.4365 2.5 9.19795 4.73858 9.19795 7.5V9.50977H7.19795L7.19795 13.4901H9.19795V21.5Z"></path>
                        </svg>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                            <path d="M8 19H5V8H8V19ZM6.5 6.73269C5.5 6.73269 4.75 5.94295 4.75 5.03456C4.75 4.06834 5.5 3.25 6.5 3.25C7.5 3.25 8.25 4.06834 8.25 5.03456C8.25 5.94295 7.5 6.73269 6.5 6.73269ZM20 19H17V13.5656C17 12.2852 16.92 10.6358 15.132 10.6358C13.253 10.6358 13.013 12.0468 13.013 13.5422V19H9.98699V8H12.986V9.38218H13.013C13.414 8.60833 14.39 7.82855 15.774 7.82855C18.736 7.82855 19.333 9.77161 19.333 12.2968V19H20Z"></path>
                        </svg>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                            <path d="M22.46 6C21.69 6.35 20.86 6.58 20 6.69C20.88 6.16 21.56 5.32 21.88 4.31C21.05 4.81 20.13 5.16 19.16 5.36C18.37 4.5 17.26 4 16 4C13.65 4 11.73 5.92 11.73 8.29C11.73 8.63 11.77 8.96 11.84 9.27C8.28 9.09 5.11 7.38 3 4.79C2.63 5.42 2.42 6.16 2.42 6.94C2.42 8.43 3.17 9.75 4.33 10.5C3.62 10.5 2.96 10.3 2.38 10V10.03C2.38 12.11 3.86 13.85 5.82 14.24C5.46 14.34 5.08 14.39 4.69 14.39C4.42 14.39 4.15 14.36 3.89 14.31C4.43 16 6 17.26 7.89 17.29C6.43 18.45 4.58 19.13 2.56 19.13C2.2 19.13 1.85 19.09 1.5 19C3.4 20.21 5.66 21 8.11 21C16.03 21 20.36 14.46 20.36 8.79C20.36 8.6 20.36 8.42 20.35 8.23C21.19 7.63 21.91 6.87 22.46 6Z"></path>
                        </svg>
                    </div>
                </div>
                <div className="footer-content-center">
                    <h2>CÔNG TY</h2>
                    <ul>
                        <li>Trang chủ</li>
                        <li>Về chúng tôi</li>
                        <li>Giao hàng</li>
                        <li>Chính sách bảo mật</li>
                    </ul>
                </div>
                <div className="footer-content-right">
                    <h2>LIÊN HỆ</h2>
                    <ul>
                        <li>SĐT: 0123 456 789</li>
                        <li>Email: anngockhanh0145@gmail.com</li>
                    </ul>
                </div>
            </div>
            <hr />
            <p className="footer-copyright">
                © 2024 FoodDel. All rights reserved.
            </p>
        </div>
    )
}

export default Footer