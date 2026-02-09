import React, { useState, useEffect } from 'react';
import client from '../../sanityClient';
import { urlFor } from '../../sanityClient';

function Category() {
    const [activeCategory, setActiveCategory] = useState('MEN');
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            const data = await client.fetch(
                `*[_type == "category" && categoryType == $categoryType] 
                | order(position asc) { 
                    _id, 
                    image,
                    position // Include position if needed in your component
                }`, 
                { categoryType: activeCategory }
            );
            setCategories(data);
        };
    
        fetchCategories();
    }, [activeCategory]);

  return (
    <div className='ecomx-section-category'>
      <div className='container'>
        <div className='ecomx-category-navbar'>
          <ul className='ecomx-category-navbar-list'>
            <li
              className={`ecomx-category-navbar-list-item ${activeCategory === 'MEN' ? 'active' : ''}`}
              onClick={() => setActiveCategory('MEN')}>
              MEN
            </li>
            <li
              className={`ecomx-category-navbar-list-item ${activeCategory === 'WOMEN' ? 'active' : ''}`}
              onClick={() => setActiveCategory('WOMEN')}>
              WOMEN
            </li>
          </ul>
        </div>
        <div className='ecomx-category-card-wrap row container'>
          {categories.map(category => (
            <div key={category._id} className='ecomx-category-card card'>
              <a className='ecomx-category-card-link' href=''>
                <div className='ecomx-category-content'>
                  <img src={urlFor(category.image).width(300).url()} alt={category.title}/>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Category