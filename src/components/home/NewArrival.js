import React, { useEffect, useState } from 'react';
import client from '../../sanityClient'; // Adjust the import path as necessary
import { urlFor } from '../../sanityClient';

function NewArrival() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
        try {
            const data = await client.fetch(`*[_type == "Product"] | order(publishedAt desc)[0...6]{
            _id,
            name,
            image,
            price,
            link,
            }`);
            setProducts(data);
        } catch (error) {
            console.error('Error fetching new arrivals:', error);
        }
        };

        fetchProducts();
    }, []);
  return (
    <div className='ecomx-new-arrival-section'>
      <div className='container'>
        <div className='ecomx-new-arrival-title'>
          <h3>New Arrival 🔥</h3>
        </div>
        <div className='ecomx-new-arrival-product-card-container'>
            {products.length > 0 ? (
                products.slice(0, 4).map((product) => (
                    <div key={product._id} className='card ecomx-product-card'>
                    <a href={product.link} className='ecomx-product-card-link'>
                        <img 
                        src={urlFor(product.image).width(300).url()} 
                        alt={product.name} 
                        className='ecomx-product-image' 
                        />
                        <div className='ecomx-product-info'>
                        <h4>{product.name}</h4>
                        <p>₹{product.price}</p>
                        </div>
                    </a>
                    </div>
                ))
                ) : (<p>No new arrivals found.</p>)
            }
        </div>
      </div>
    </div>
  )
}

export default NewArrival