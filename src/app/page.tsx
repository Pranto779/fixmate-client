import React from 'react';
import Hero from './components/herosection';
import FeaturedServices from './components/Dynamic Featured Services';
import PopularCategories from './components/Popular Categories';
import HowitWorks from './How-It-work/HowItWork';


const Home = () => {
  return (
    <div>
    <Hero/>
    <FeaturedServices/>
    <HowitWorks/>
    <PopularCategories/>
    </div>
  );
};

export default Home;