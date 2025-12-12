import React from 'react'
import './Home.css'
import Header from '../../components/Header/Header.jsx'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu.jsx'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay.jsx'
const Home = () => {

  const [category, setCategory] = React.useState("all");
  const exploreMenuRef = React.useRef(null);

  const scrollToMenu = () => {
    exploreMenuRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <Header scrollToMenu={scrollToMenu} />
      <div ref={exploreMenuRef}>
        <ExploreMenu category={category} setCategory={setCategory} />
      </div>
      <FoodDisplay category={category} />
    </div>
  )
}

export default Home