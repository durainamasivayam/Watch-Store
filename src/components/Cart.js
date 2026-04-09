import React from 'react';

function Cart({ cart }) {

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    return (
        <div style={{ padding: '20px' }}>
            <h2>🛒 Cart</h2>

            {cart.length === 0 ? (
                <p>No items in cart</p>
            ) : (
                <div>
                    {cart.map((item, index) => (
                        <div key={index}>
                            <p>{item.name} - ₹{item.price}</p>
                        </div>
                    ))}

                    <h3>Total: ₹{total}</h3>
                </div>
            )}
        </div>
    );
}

export default Cart;