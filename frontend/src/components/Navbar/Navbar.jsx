import React, { useContext } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets.js'
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext.jsx';

const Navbar = ({ setShowLogin }) => {

    const [menu, setMenu] = React.useState("home");
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
    const [scrolled, setScrolled] = React.useState(false);

    const [showSearch, setShowSearch] = React.useState(false);
    const { getTotalCartAmount, token, setToken, searchTerm, setSearchTerm } = useContext(StoreContext)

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

    const [showProfileDropdown, setShowProfileDropdown] = React.useState(false);
    const profileRef = React.useRef(null);

    // Close dropdown when clicking outside
    React.useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setShowProfileDropdown(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [profileRef]);

    const logout = () => {
        localStorage.removeItem("token");
        setToken("");
        navigate("/");
        setShowProfileDropdown(false);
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
            <img src={assets.logo} alt="Food Del Logo" className='logo' onClick={() => handleMenuClick("home", "top")} />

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
                <Link to='/feedback' onClick={() => { setMenu("feedback"); setMobileMenuOpen(false); }} className={menu === "feedback" ? "active" : ""}>Feedback</Link>
            </ul>
            <div className="navbar-right">
                <div className={`navbar-search-container ${showSearch ? 'active' : ''}`}>
                    <input
                        type="text"
                        placeholder="Tìm kiếm món ăn..."
                        className={`navbar-search-input ${showSearch ? 'open' : ''}`}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <img src={assets.search_icon} alt='' onClick={() => setShowSearch(!showSearch)} />
                </div>
                <div className="navbar-search-icon">
                    <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
                    <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
                </div>
                {
                    !token ? <button onClick={() => setShowLogin(true)}>Đăng nhập</button>
                        : <div className='navbar-profile' ref={profileRef} onClick={() => setShowProfileDropdown(!showProfileDropdown)}>
                            <img src={assets.profile_icon} alt="" />
                            <ul className={`navbar-profile-dropdown ${showProfileDropdown ? "show" : ""}`}>
                                <li onClick={(e) => { e.stopPropagation(); navigate('/myorders'); setShowProfileDropdown(false); }}><img src={assets.bag_icon} alt="" />Đơn hàng</li>
                                <hr />
                                <li onClick={(e) => { e.stopPropagation(); logout(); }}><img src={assets.logout_icon} alt="" />Đăng xuất</li>
                            </ul>
                        </div>
                }
            </div>
        </div>
    )
}

export default Navbar