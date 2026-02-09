import React from 'react'

function Order() {
  return (
    <div className='ecomx-order'>
        <div className='ecomx-account-header'>
            <h1>Order</h1>
        </div>
        <div className='ecomx-order-list'>
            <ul>
                <li className='ecomx-order-item' >
                    <div className='order-status col'>
                        <div className='order-status-text'>

                        </div>
                        <span className='order-status-date'></span>
                    </div>
                    <div className='order-product'>
                        <a className='order-product-link'>
                            <div className='row'>
                                <img className='order-product-img'/>
                                <div className='col'>
                                    <span className='order-product-name'></span>
                                    <span className='order-product-size'></span>
                                </div>
                            </div>
                        </a>
                    </div>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Order