import React, { useState } from 'react';
import './ImageSlider.css';

const ImageSlider = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const goToPrevious = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    const goToNext = () => {
        const isLastSlide = currentIndex === images.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };

    const goToSlide = (slideIndex) => {
        setCurrentIndex(slideIndex);
    };

    if (!images || images.length === 0) return null;

    return (
        <div className="slider-container">
            <div className="slider-image-wrapper">
                <img
                    src={images[currentIndex]}
                    alt={`Product view ${currentIndex + 1}`}
                    className="slider-image"
                />

                {images.length > 1 && (
                    <>
                        <button className="slider-arrow left-arrow" onClick={goToPrevious}>
                            ❮
                        </button>
                        <button className="slider-arrow right-arrow" onClick={goToNext}>
                            ❯
                        </button>
                    </>
                )}
            </div>

            {images.length > 1 && (
                <div className="dots-container">
                    {images.map((img, slideIndex) => (
                        <div
                            key={slideIndex}
                            className={`dot ${currentIndex === slideIndex ? 'active' : ''}`}
                            onClick={() => goToSlide(slideIndex)}
                        ></div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ImageSlider;
