import React from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../context/StoreContext.jsx'
import FoodItem from '../FoodItem/FoodItem.jsx'

const FoodDisplay = ({ category }) => {

  const { food_list } = React.useContext(StoreContext);

  // Filter food items based on category
  const filteredFoodList = food_list?.filter((item) => {
    return category === "all" || category === item.category;
  });

  return (
    <div className='food-display' id='food-display'>
      <h2>Menu</h2>
      <div className="food-display-list">
        {filteredFoodList && filteredFoodList.length > 0 ? (
          filteredFoodList.map((item, index) => (
            <FoodItem
              key={index}
              id={item._id}
              name={item.name}
              price={item.price}
              description={item.description}
              image={item.image}
            />
          ))
        ) : (
          <div className="food-display-empty">
            <div className="empty-icon">🍽️</div>
            <h3>Đã hết sản phẩm</h3>
            <p>Hiện tại không có món ăn nào trong danh mục này</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default FoodDisplay;