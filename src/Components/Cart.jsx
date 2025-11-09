import React, { useContext } from 'react';
import { CartContext } from './CartContext';
import { Link } from 'react-router-dom';

function Cart() {
  const { cartItems, setCartItems } = useContext(CartContext);

  const handleRemove = (index) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);
    setCartItems(updatedCart);
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-primary"> My Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-muted">Your cart is empty.</p>
      ) : (
        <ul className="list-group">
          {cartItems.map((item, index) => (
            <li
              key={index}
              className="list-group-item d-flex align-items-center justify-content-between"
              style={{ borderRadius: '8px', marginBottom: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}
            >
              <div className="d-flex align-items-center">
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: '60px', height: '60px', objectFit: 'contain', marginRight: '15px' }}
                />
                <div>
                  <h6 className="mb-1">{item.title}</h6>
                  <p className="mb-0 text-success">₹ {item.price}</p>
                </div>
              </div>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => handleRemove(index)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <Link to='/' className='btn btn-info mt-3'>Back to Home</Link>
    </div>
  );
}

export default Cart;
