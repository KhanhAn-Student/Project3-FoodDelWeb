import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'

const ExploreMenu = ({ category, setCategory }) => {
    const categoryTranslations = {
        "Salad": "Salad",
        "Rolls": "Cuốn",
        "Deserts": "Tráng miệng",
        "Sandwich": "Bánh mì",
        "Cake": "Bánh ngọt",
        "Pure Veg": "Thuần chay",
        "Pasta": "Cơm",
        "Noodles": "Bún"
    };

    return (
        <div className='explore-menu' id='explore-menu'>
            <h1>Khám phá thực đơn</h1>
            <p className='explore-menu-text'>Khám phá đa dạng các món ăn ngon được tuyển chọn kỹ lưỡng bởi các đầu bếp chuyên nghiệp. Từ món truyền thống đến hiện đại, mỗi bữa ăn đều được chế biến từ nguyên liệu tươi ngon nhất. Xem thực đơn và chọn món ngay hôm nay!</p>
            <div className="explore-menu-list">
                {menu_list.map((item, index) => {
                    return (
                        <div onClick={() => setCategory(prev => prev === item.menu_name ? "all" : item.menu_name)} key={index} className="explore-menu-list-item">
                            <img className={category === item.menu_name ? "active" : ""} src={item.menu_image} alt="" />
                            <p>{categoryTranslations[item.menu_name] || item.menu_name}</p>
                        </div>
                    )
                })}
            </div>
            <hr />
        </div>
    )
}

export default ExploreMenu