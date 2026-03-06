import React, { useEffect, useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from 'react-icons/bs';
import '../CSS/ImageSlider.css';

export default function ImageSlider({ url, limit }) {
    const [images, setImages] = useState([]);
    const [curImage, SetCurImage] = useState(0);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    async function fetchImages(getUrl) {
        try {
            setLoading(true)
            const res = await fetch(`${getUrl}?page=1&limit=${limit}`);
            const data = await res.json();

            if (data) {
                setImages(data)
                setLoading(false)

            }
        } catch (e) {
            setError(e.message);
            setLoading(false)
        }

    }

    function handlePrev() {
        SetCurImage(curImage === 0 ? images.length - 1 : curImage - 1)
    }

    function handleNext() {
        SetCurImage(prev => (prev + 1) % images.length);
    }

    useEffect(() => {
        if (url !== '') fetchImages(url)
    }, [url])
    console.log(images)

    // useEffect(() => {
    //     if (images.length === 0) return;

    //     const timer = setInterval(() => {
    //         SetCurImage(prev =>
    //             prev === images.length - 1 ? 0 : prev + 1
    //         );
    //     }, 3000);

    //     return () => clearInterval(timer);

    // }, [images]);

    if (loading) {
        return <div>Please wait the data is loading.........</div>
    }
    if (error !== null) {
        return <div>Error Occured....! {error}</div>
    }
    return (
        <div className="container">
            <BsArrowLeftCircleFill
                className="arrow arrow-left"
                onClick={handlePrev}
            />
            {
                images && images.length ?
                    images.map((imagesItem, index) => (<img
                        key={imagesItem.id}
                        alt={imagesItem.download_url}
                        src={imagesItem.download_url}
                        className={curImage === index ? "current-image" : "current-image hide-current-image"}
                    />))
                    : null
            }
            <BsArrowRightCircleFill
                className="arrow arrow-right"
                onClick={handleNext}
            />

            <span className="circle-indicator">
                {images && images.length
                    ? images.map((_, index) => (
                        <button
                            key={index}
                            className={
                                curImage === index
                                    ? "current-indicator active"
                                    : "current-indicator"
                            }
                            onClick={() => SetCurImage(index)}
                        ></button>
                    ))
                    : null}
            </span>

        </div>
    );
}