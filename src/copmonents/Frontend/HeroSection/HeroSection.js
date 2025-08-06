import React, { useState, useEffect } from 'react';
import image1 from '../../../assets/bannar1.png';
import image2 from '../../../assets/bannar2.png';
import image3 from '../../../assets/bannar3.jpg';
import image4 from '../../../assets/bannar4.jpg';

export default function HeroSection() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setIndex(prevIndex => (prevIndex + 1) % 4);
        }, 3000); // Change slide every 3 seconds

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div id="carouselExampleAutoplaying" className="carousel slide content " data-bs-ride="carousel">
            <div className="carousel-inner">
                <div className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                    <img src={image1} className="d-block w-100 " alt="..." />
                </div>
                <div className={`carousel-item ${index === 1 ? 'active' : ''}`}>
                    <img src={image2} className="d-block w-100  " alt="..." />
                </div>
                <div className={`carousel-item ${index === 2 ? 'active' : ''}`}>
                    <img src={image3} className="d-block w-100" alt="..." />
                </div>
                <div className={`carousel-item ${index === 3 ? 'active' : ''}`}>
                    <img src={image4} className="d-block w-100" alt="..." />
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    )
}
