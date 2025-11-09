import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CartContext } from './CartContext';

function ProductDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);  

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(res => {
        setData(res);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2 className="text-center mt-5">Loading...</h2>;
  if (!data) return <h2 className="text-center mt-5">No product found!</h2>;

  const handleAddToCart = () => {
    addToCart(data);  
    alert('Product added to cart!');
  };

  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-md-5 d-flex flex-column align-items-center">
          <img src={data.image} alt={data.title} className="img-fluid rounded shadow mb-3" style={{ maxHeight: '400px', objectFit: 'contain' }} />
          {data.rating && (
            <div className="text-center">
              <span className="badge bg-success fs-6 px-3 py-2">
                <i className="fa-solid fa-star"></i> {data.rating.rate} / 5 &nbsp; | &nbsp; {data.rating.count} Reviews
              </span>
              <p className="mt-2 text-muted fst-italic">
                "A product loved by hundreds of happy customers!"
              </p>
            </div>
          )}
        </div>
        <div className="col-md-7">
          <h2 className="mb-3">{data.title}</h2>
          <p className="text-muted">{data.category}</p>
          <h3 className="text-success">₹ {data.price}</h3>
          <p className="mt-3">{data.description}</p>

          <button onClick={handleAddToCart} className="btn btn-primary mt-3">
            Add to Cart
          </button>
          &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;
          <Link to='/' className='btn btn-info mt-3'>Back to home</Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
