import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import "../CSS/Accordian.css";

export default function StarRating({ noOfStars = 10 }) {

    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);

    function handleClick(getCurId) {
        setRating(getCurId);
    }

    function handleMoveEnter(getCurId) {
        setHover(getCurId);
    }

    function handleMoveLeave() {
        setHover(0);
    }

    return (
        <div>
            {Array.from({ length: noOfStars }).map((_, index) => (
                <FaStar
                    key={index}
                    className={index <= (hover || rating) ? "active" : "inActive"}
                    onClick={() => handleClick(index)}
                    onMouseEnter={() => handleMoveEnter(index)}
                    onMouseLeave={handleMoveLeave}
                    size={40}
                />
            ))}
        </div>
    );
}