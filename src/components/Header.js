import React, { useEffect, useState } from 'react';
import client, { urlFor } from '../sanityClient';
import logo from '../assests/images/logo.svg';

function Header() {
    const [messages, setMessages] = useState([]);
    const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
    const [isSearchOpen, setIsSearchOpen] = useState(false); // Use boolean
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);

    const openSearch = () =>{
        setIsSearchOpen(true);
    };
    // Close search
    const closeSearch = () => {
        setIsSearchOpen(false);
    };

    useEffect(() => {
        // Fetch announcements from Sanity
        client.fetch('*[_type == "Announcement"] {message, publishedAt}')
            .then((data) => {
                setMessages(data);
            })
            .catch((err) => {
                console.error('Error fetching announcements:', err);
            });
    }, []);

    useEffect(() => {
        // Set up the interval to change the message every 4 seconds
        const interval = setInterval(() => {
            setCurrentMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
        }, 4000);

        // Clean up the interval on component unmount
        return () => clearInterval(interval);
    }, [messages.length]);

    const handleSearchChange = (e) => {
        const query = e.target.value;
        setSearchQuery(query);
    
        if (query.length > 2) { // Start searching after 3 characters
          fetchProducts(query);
        } else {
          setSearchResults([]); // Clear results for short queries
        }
      };
    

      const fetchProducts = async (query) => {
        const results = await client.fetch(`*[_type == "Product" && (
            name match "${query}*" || 
            description match "*${query}*" || 
            tag match "*${query}*" || 
            category match "*${query}*" || 
            color match "*${query}*" || 
            gender match "*${query}*" || 
            fit match "*${query}*" || 
            neck match "*${query}*"
          )]{
          _id,
          name,
          image,
          link,
          price,
          description,
          tag,
          category,
          color,
          gender,
          fit,
          neck
        }`);
        setSearchResults(results);
      };
  return (
    <div className='ecomx-section-header'>
        <div className='ecomx-section-announcement'>
            <div className='ecomx-copy-announcement'>
                {messages.length > 0 && (
                    <div className='ecomx-announcement-message ecomx-announcement-message-items'>
                        • {messages[currentMessageIndex].message} •
                    </div>
                )}
            </div>
        </div>
        <div className='ecomx-section-navbar'>
            <div className='container col'>
                <div className='ecomx-navbar-header'>
                    <div className='ecomx-navbar-logo'>
                        <a href='/' className='ecomx-navbar-logo-link'>
                            <img src={logo} alt="Ecomx Logo" />
                            <span>Ecom<span className='ecomx-color-two'>x</span></span>
                        </a>
                    </div>
                    <div className='ecomx-header-right-wing'>
                        <div className='ecomx-header-icon-list'>
                            <button className='ecomx-header-icon-list-link' onClick={openSearch}>
                                <svg focusable="false" width="18" height="18" className="icon" viewBox="0 0 18 18">
                                    <path d="M12.336 12.336c2.634-2.635 2.682-6.859.106-9.435-2.576-2.576-6.8-2.528-9.435.106C.373 5.642.325 9.866 2.901 12.442c2.576 2.576 6.8 2.528 9.435-.106zm0 0L17 17" fill="none" stroke="currentColor" strokeWidth="2"></path>
                                </svg>
                            </button>
                            <a className='ecomx-header-icon-list-link' href='/account'>
                                <svg focusable="false" width="18" height="17" className="icon" viewBox="0 0 18 17">
                                    <circle cx="9" cy="5" r="4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"></circle>
                                    <path d="M1 17v0a4 4 0 014-4h8a4 4 0 014 4v0" fill="none" stroke="currentColor" strokeWidth="2"></path>
                                </svg>
                            </a>
                            <a className='ecomx-header-icon-list-link' href='/cart'>
                                <svg focusable="false" width="20" height="18" className="icon" viewBox="0 0 20 18">
                                    <path d="M3 1h14l1 16H2L3 1z" fill="none" stroke="currentColor" strokeWidth="2"></path>
                                    <path d="M7 4v0a3 3 0 003 3v0a3 3 0 003-3v0" fill="none" stroke="currentColor" strokeWidth="2"></path>
                                </svg>
                                <span className='ecomx-header-counter-icon'>0</span>
                            </a>
                        </div>
                        <div className={`ecomx-drawer ${isSearchOpen ? 'drawer-active' : ''}`}>
                            <div className='ecomx-drawer-box'>
                                <form action='/search' method='get'>
                                    <svg focusable="false" width="18" height="18" className="icon icon--drawer" viewBox="0 0 18 18">
                                        <path d="M12.336 12.336c2.634-2.635 2.682-6.859.106-9.435-2.576-2.576-6.8-2.528-9.435.106C.373 5.642.325 9.866 2.901 12.442c2.576 2.576 6.8 2.528 9.435-.106zm0 0L17 17" fill="none" stroke="currentColor" strokeWidth="2"></path>
                                    </svg>
                                    <input type='text' name='search' placeholder='Search' value={searchQuery} onChange={handleSearchChange} />
                                </form>
                                <button type="button" className="search-close-button" onClick={closeSearch}>
                                    <svg focusable="false" width="14" height="14" className="icon icon--close" viewBox="0 0 14 14">
                                        <path d="M13 13L1 1M13 1L1 13" stroke="currentColor" strokeWidth="2" fill="none"></path>
                                    </svg>
                                </button>
                            </div>
                            <div className='search-result'>
                                <ul>
                                    {searchResults.length > 0 ? (
                                        searchResults.slice(0,4).map(product => (
                                            <li key={product._id} className="product-item">
                                                <a href={product.link}>
                                                    <img src={urlFor(product.image).width(300).url()} alt={product.name} className="product-image"/>
                                                    <div className="product-copy">
                                                        <h6 className="product-name">{product.name}</h6>
                                                        <span className="product-price">₹{product.price}</span>
                                                    </div>
                                                </a>
                                            </li>
                                        ))
                                    ) 
                                    :<></>}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

  )
}

export default Header