import React, { useEffect, useState } from 'react';
import client from '../../sanityClient';
import { urlFor } from '../../sanityClient';

function Collection() {
    const [collection, setCollection] = useState([]);

    useEffect(() => {
        const fetchCollection = async () => {
            const data = await client.fetch(`*[_type == "Collection"]{
                _id,
                title,
                image,
                link,
                publishedAt
            } | order(publishedAt desc)`);
            setCollection(data);
        };

        fetchCollection();
    }, []);
  return (
    <div className='ecomx-collection-section'>
        <div className='row'>
            {collection.length > 0 && (
                <div className='col ecomx-collection-col'>
                    <div className='card ecomx-collection-card equal'>
                        <a href={collection[0].link}>
                            <img
                                className='image-scrollable'
                                src={urlFor(collection[0].image).url()}
                                alt={collection[0].title}
                            />
                        </a>
                    </div>
                    <div className='ecomx-collection-card-lable'>
                        <h3 className='ecomx-collection-card-title'>{collection[0].title}</h3>
                        <a className='ecomx-collection-link' href={collection[0].link}>Explore</a>
                    </div>
                </div>
            )}
            {collection.length > 1 && (
                <div className='col'>
                    <div className='card ecomx-collection-card equal'>
                        <a href={collection[1].link}>
                            <img
                                className='image-scrollable'
                                src={urlFor(collection[1].image).url()}
                                alt={collection[1].title}
                            />
                        </a>
                    </div>
                    <div className='ecomx-collection-card-lable'>
                        <h3 className='ecomx-collection-card-title'>{collection[1].title}</h3>
                        <a className='ecomx-collection-link' href={collection[1].link}>Explore</a>
                    </div>
                </div>
            )}
        </div>
    </div>
  )
}

export default Collection