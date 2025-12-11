import React, { useContext } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets';
import { useState } from 'react';
import { StoreContext } from '../../context/StoreContext';
import axios from "axios"
const LoginPopup = ({ setShowLogin }) => {

    const { url, setToken } = useContext(StoreContext)

    const [currState, setCurrState] = React.useState("Đăng nhập");
    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    })
    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }))
    }
    const onLogin = async (event) => {
        event.preventDefault()
        let newUrl = url;
        if (currState === "Đăng nhập") {
            newUrl += "/api/user/login"
        } else {
            newUrl += "/api/user/register"
        }

        const response = await axios.post(newUrl, data);

        if (response.data.success) {
            setToken(response.data.token);
            localStorage.setItem("token", response.data.token);
            setShowLogin(false)
        }
        else {
            alert(response.data.message)
        }
    }


    return (
        <div className="login-popup">
            <form onSubmit={onLogin} className="login-popup-container">
                <div className="login-popup-title">
                    <h2>{currState}</h2>
                    <button
                        type="button"
                        onClick={() => setShowLogin(false)}
                        className="login-popup-close"
                        aria-label="Close"
                    >
                        ×
                    </button>
                </div>
                <div className="login-popup-inputs">
                    {currState === "Đăng nhập" ? <></> : <input name='name' onChange={onChangeHandler} value={data.name} type="text" placeholder='Tên của bạn' required />}

                    <input name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Email của bạn' required />
                    <input name='password' onChange={onChangeHandler} value={data.password} type="password" placeholder='Mật khẩu' required />
                </div>
                <button type='submit'>
                    {currState === "Đăng ký" ? "Tạo tài khoản" : "Đăng nhập"}
                </button>
                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>Bằng cách tiếp tục, bạn đồng ý với Điều khoản dịch vụ và Chính sách bảo mật của chúng tôi.</p>
                </div>
                {currState === "Đăng nhập"
                    ? <p>Bạn chưa có tài khoản? <span onClick={() => setCurrState("Đăng ký")}>Đăng ký ngay</span></p>
                    : <p>Bạn đã có tài khoản? <span onClick={() => setCurrState("Đăng nhập")}>Đăng nhập ngay</span></p>}


            </form>
        </div>
    )
}

export default LoginPopup