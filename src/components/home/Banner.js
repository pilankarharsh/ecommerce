import React, { useEffect, useState } from 'react';
import client from '../../sanityClient';
import { urlFor } from '../../sanityClient';

function Banner() {
    const [banners, setBanners] = useState([]);
    const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  
    useEffect(() => {
      const handleResize = () => {
        setWindowWidth(window.innerWidth);
        setIsMobile(window.innerWidth <= 768);
      };
  
      window.addEventListener('resize', handleResize);
      handleResize();
  
      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }, []);
  
    useEffect(() => {
      const fetchBanners = async () => {
        const query = isMobile
          ? `*[_type == "Banners"]{ _id, imageMobile, link, publishedAt } | order(publishedAt desc)`
          : `*[_type == "Banners"]{ _id, imageWeb, link, publishedAt } | order(publishedAt desc)`;
  
        const data = await client.fetch(query);
        setBanners(data);
      };
  
      fetchBanners();
    }, [isMobile]);
  
    useEffect(() => {
      const interval = setInterval(() => {
        setCurrentBannerIndex((prevIndex) => (prevIndex + 1) % banners.length);
      }, 5000); // Change image every 5 seconds
  
      return () => clearInterval(interval); // Clear interval on unmount
    }, [banners.length]);
  
    const handleIndicatorClick = (index) => {
      setCurrentBannerIndex(index);
    };
  
    const getImageUrl = (banner) => {
      if (isMobile) {
        return urlFor(banner.imageMobile).width(600).url();
      }
      return urlFor(banner.imageWeb).width(1200).url();
    };
  
  return (
    <div className="ecomx-section-banner">
      {banners.length > 0 && (
        <a href={banners[currentBannerIndex].link} className="banner-link">
          <div className="banner">
            <img
              src={getImageUrl(banners[currentBannerIndex])}
              alt={`Banner ${currentBannerIndex + 1}`}
              className="banner-image"
            />
          </div>
        </a>
      )}
      {/* Banner Indicators */}
      <div className="ecomx-banner-indicators">
        {banners.map((_, index) => (
          <span
            key={index}
            className={`indicator ${index === currentBannerIndex ? 'active' : ''}`}
            onClick={() => handleIndicatorClick(index)}
          />
        ))}
      </div>
    </div>
  )
}

export default Banner