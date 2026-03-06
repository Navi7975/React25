import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Accordian from "./components/Accordian";
import RandomColor from './components/RandomColor';
import StarRating from './components/StarRating';
import ImageSlider from './components/ImageSlider';
import Home from './components/Home';



function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/accordian" element={<Accordian />} />
          <Route path="/random-color" element={<RandomColor />} />
          <Route path="/star-rating" element={<StarRating />} />
          <Route path="/image-slider"
            element={<ImageSlider
            url={"https://picsum.photos/v2/list"}
            limit={"10"}
            />}
          />

        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
