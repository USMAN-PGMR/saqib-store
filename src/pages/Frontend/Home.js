import React from 'react';
import Header from '../../copmonents/Frontend/Header/Header';
import DarkFooter from '../../copmonents/Frontend/DarkFooter';
import NewsLetter from '../../copmonents/Frontend/NewsLetter/NewsLetter';
// import RiComputerLine from 'react-icons';
import Testimonial from '../../copmonents/Frontend/Testimonial/Testimonial';
import Greatoffer from '../../copmonents/Frontend/Greatoffer';
import Trending from '../../copmonents/Frontend/Trending/Trending';
import HeroSection from '../../copmonents/Frontend/HeroSection';
// import LargeSlider from '../../copmonents/Frontend/LargeSlider/LargeSlider';
import HowDo from '../../copmonents/Frontend/HowDo';


export default function Home() {
 
  return (
    <>
      <Header />
      <div className="mainBg " >


       {/* hero section */}
       <HeroSection/>
        {/* What we do */}
        <HowDo/>
        {/* large mid slide */}
        {/* <LargeSlider/> */}
                {/* trendings */}
        <Trending/>
        {/* greate offer */}
        <Greatoffer/>
        <Testimonial/>
        {/* News Letters */}
        <NewsLetter />
        {/* footer */}
        <DarkFooter/>
      </div>
    </>
  )
}
