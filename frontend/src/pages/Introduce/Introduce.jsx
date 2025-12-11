import React from 'react'
import './Introduce.css'

const Introduce = () => {
    return (
        <div className='introduce'>
            <div className='introduce-container'>
                {/* Hero Section */}
                <section className='introduce-hero'>
                    <h1>Chào Mừng Đến Với Food-Del</h1>
                    <p className='introduce-tagline'>Quán ăn ngon tại Hà Nội - Giao hàng tận nơi nhanh chóng</p>
                </section>

                {/* About Section */}
                <section className='introduce-section'>
                    <h2>Về Chúng Tôi</h2>
                    <div className='introduce-content'>
                        <p>
                            Food-Del là quán ăn chuyên cung cấp các món ăn ngon, chất lượng tại Hà Nội.
                            Với đội ngũ đầu bếp giàu kinh nghiệm và nguyên liệu tươi ngon được chọn lọc kỹ càng,
                            chúng tôi cam kết mang đến những bữa ăn ngon miệng và bổ dưỡng cho khách hàng.
                        </p>
                        <p>
                            Chúng tôi cung cấp dịch vụ giao hàng tận nơi trong khu vực Hà Nội,
                            đảm bảo món ăn luôn được giao nóng hổi và đúng giờ đến tay bạn.
                        </p>
                    </div>
                </section>

                {/* Mission Section */}
                <section className='introduce-section'>
                    <h2>Cam Kết Của Chúng Tôi</h2>
                    <div className='introduce-mission'>
                        <div className='mission-card'>
                            <div className='mission-icon'>🎯</div>
                            <h3>Chất Lượng</h3>
                            <p>Nguyên liệu tươi ngon, chế biến cẩn thận, đảm bảo vệ sinh an toàn thực phẩm</p>
                        </div>
                        <div className='mission-card'>
                            <div className='mission-icon'>⚡</div>
                            <h3>Giao Nhanh</h3>
                            <p>Giao hàng nhanh chóng trong khu vực Hà Nội, món ăn luôn nóng hổi</p>
                        </div>
                        <div className='mission-card'>
                            <div className='mission-icon'>💯</div>
                            <h3>Tận Tâm</h3>
                            <p>Phục vụ tận tình, chu đáo, luôn lắng nghe phản hồi từ khách hàng</p>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className='introduce-section'>
                    <h2>Tại Sao Chọn Food-Del?</h2>
                    <div className='introduce-features'>
                        <div className='feature-item'>
                            <span className='feature-number'>01</span>
                            <h3>Thực Đơn Đa Dạng</h3>
                            <p>Nhiều món ăn ngon từ truyền thống đến hiện đại</p>
                        </div>
                        <div className='feature-item'>
                            <span className='feature-number'>02</span>
                            <h3>Giao Hàng Tận Nơi</h3>
                            <p>Phục vụ giao hàng trong khu vực Hà Nội</p>
                        </div>
                        <div className='feature-item'>
                            <span className='feature-number'>03</span>
                            <h3>Giá Cả Hợp Lý</h3>
                            <p>Chất lượng tốt với mức giá phải chăng</p>
                        </div>
                        <div className='feature-item'>
                            <span className='feature-number'>04</span>
                            <h3>Thanh Toán Dễ Dàng</h3>
                            <p>Hỗ trợ thanh toán Online</p>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className='introduce-section introduce-stats'>
                    <h2>Thành Tích Của Quán</h2>
                    <div className='stats-grid'>
                        <div className='stat-card'>
                            <h3>5+</h3>
                            <p>Năm kinh nghiệm</p>
                        </div>
                        <div className='stat-card'>
                            <h3>100+</h3>
                            <p>Đơn hàng mỗi ngày</p>
                        </div>
                        <div className='stat-card'>
                            <h3>5,000+</h3>
                            <p>Khách hàng thân thiết</p>
                        </div>
                        <div className='stat-card'>
                            <h3>4.8/5</h3>
                            <p>Đánh giá trung bình</p>
                        </div>
                    </div>
                </section>


            </div>
        </div>
    )
}

export default Introduce
