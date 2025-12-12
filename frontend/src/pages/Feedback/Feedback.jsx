import React, { useState } from 'react'
import './Feedback.css'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Feedback = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            toast.error('Vui lòng điền đầy đủ thông tin!');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            toast.error('Email không hợp lệ!');
            return;
        }

        // TODO: Send feedback to backend API
        console.log('Feedback submitted:', formData);
        toast.success('Cảm ơn bạn đã gửi feedback! Chúng tôi sẽ phản hồi sớm nhất.');

        // Reset form
        setFormData({
            name: '',
            email: '',
            subject: '',
            message: ''
        });

        // Redirect to home after 3 seconds
        setTimeout(() => {
            navigate('/');
        }, 3000);
    };

    return (
        <div className='feedback-page'>
            <div className='feedback-container'>
                <div className='feedback-header'>
                    <h1>Gửi Feedback</h1>
                    <p>Chúng tôi luôn lắng nghe ý kiến của bạn để cải thiện dịch vụ tốt hơn</p>
                </div>

                <form className='feedback-form' onSubmit={handleSubmit}>
                    <div className='form-group'>
                        <label htmlFor='name'>Họ và tên <span className='required'>*</span></label>
                        <input
                            type='text'
                            id='name'
                            name='name'
                            value={formData.name}
                            onChange={handleChange}
                            placeholder='Nhập họ và tên của bạn'
                        />
                    </div>

                    <div className='form-group'>
                        <label htmlFor='email'>Email <span className='required'>*</span></label>
                        <input
                            type='email'
                            id='email'
                            name='email'
                            value={formData.email}
                            onChange={handleChange}
                            placeholder='Nhập email của bạn'
                        />
                    </div>

                    <div className='form-group'>
                        <label htmlFor='subject'>Tiêu đề <span className='required'>*</span></label>
                        <input
                            type='text'
                            id='subject'
                            name='subject'
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder='Tiêu đề feedback'
                        />
                    </div>

                    <div className='form-group'>
                        <label htmlFor='message'>Nội dung <span className='required'>*</span></label>
                        <textarea
                            id='message'
                            name='message'
                            value={formData.message}
                            onChange={handleChange}
                            placeholder='Nhập nội dung feedback của bạn...'
                            rows='6'
                        />
                    </div>

                    <button type='submit' className='submit-btn'>Gửi Feedback</button>
                </form>

                <div className='contact-note'>
                    <p>Hoặc liên hệ trực tiếp với chúng tôi qua email: <span
                        onClick={() => {
                            navigator.clipboard.writeText('anngockhanh0145@gmail.com');
                            toast.success('Đã sao chép email!');
                        }}
                        style={{ cursor: 'pointer', color: '#ff6347', fontWeight: '600' }}
                        title="Sao chép email"
                    >
                        anngockhanh0145@gmail.com
                    </span></p>
                </div>
            </div>
        </div>
    )
}

export default Feedback
