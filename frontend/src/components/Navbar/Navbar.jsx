import React, { useContext } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets.js'
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext.jsx';

const Navbar = ({ setShowLogin }) => {

    const [menu, setMenu] = React.useState("home");
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
    const [scrolled, setScrolled] = React.useState(false);

    const { getTotalCartAmount, token, setToken } = useContext(StoreContext)

    const navigate = useNavigate();
    const location = useLocation();

    const scrollToSection = (sectionId) => {
        if (sectionId === 'top') {
            // Scroll to top of page
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const element = document.getElementById(sectionId);
            if (element) {
                const yOffset = -80; // Navbar height offset
                const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
                window.scrollTo({ top: y, behavior: 'smooth' });
            }
        }
    }

    const handleMenuClick = (menuName, sectionId) => {
        setMenu(menuName);

        if (location.pathname === '/') {
            // Already on home page, just scroll
            scrollToSection(sectionId);
        } else {
            // Navigate to home first, then scroll
            navigate('/');
            setTimeout(() => {
                scrollToSection(sectionId);
            }, 500);
        }
    }

    const logout = () => {
        localStorage.removeItem("token");
        setToken("");
        navigate("/");
    }

    // Scroll detection for navbar shadow effect
    React.useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Toggle mobile menu
    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    // Close mobile menu when clicking a link
    const handleMobileMenuClick = (menuName, sectionId) => {
        setMobileMenuOpen(false);
        handleMenuClick(menuName, sectionId);
    };

    return (
        <div className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <Link to='/'><img src={assets.logo} alt="Food Del Logo" className='logo' /></Link>

            {/* Mobile Menu Toggle */}
            <div className={`navbar-menu-toggle ${mobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu}>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <ul className={`navbar-menu ${mobileMenuOpen ? 'active' : ''}`}>
                <li onClick={() => handleMobileMenuClick("home", "top")} className={menu === "home" ? "active" : ""}>Trang chủ</li>
                <li onClick={() => handleMobileMenuClick("menu", "explore-menu")} className={menu === "menu" ? "active" : ""}>Thực đơn</li>
                <Link to='/introduce' onClick={() => { setMenu("introduce"); setMobileMenuOpen(false); }} className={menu === "introduce" ? "active" : ""}>Giới thiệu</Link>
                <li onClick={() => handleMobileMenuClick("contact-us", "footer")} className={menu === "contact-us" ? "active" : ""}>Liên hệ</li>
            </ul>
            <div className="navbar-right">
                <img src={assets.search_icon} alt='' />
                <div className="navbar-search-icon">
                    <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
                    <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
                </div>
                {
                    !token ? <button onClick={() => setShowLogin(true)}>Đăng nhập</button>
                        : <div className='navbar-profile'>
                            <img src={assets.profile_icon} alt="" />
                            <ul className="navbar-profile-dropdown">
                                <li onClick={() => navigate('/myorders')}><img src={assets.bag_icon} alt="" />Đơn hàng</li>
                                <hr />
                                <li onClick={logout}><img src={assets.logout_icon} alt="" />Đăng xuất</li>
                            </ul>
                        </div>
                }
            </div>
        </div>
    )
}

export default Navbar