import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ProductList.css';

function ProductList({ addToCart }) {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:5000/api/products')
            .then(res => setProducts(res.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div className="container">
            <div className="grid">
                {products.map(product => (
                    <div className="card" key={product.id}>
                        <img 
                          src={`http://localhost:5000/images/${product.image}`} 
                          alt={product.name}
                        />
                        <h2>{product.name}</h2>
                        <p>₹{product.price}</p>

                        <button onClick={() => addToCart(product)}>
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;