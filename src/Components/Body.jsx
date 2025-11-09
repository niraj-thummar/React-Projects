import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Body() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((res) => setData(res));
  }, []);

  
  const rows = [];
  for (let i = 0; i < 4; i++) {
    rows.push(data.slice(i * 5, i * 5 + 5));
  }

  return (
    <>
      
      <div className="row my-5">
        
        <div className="d-flex flex-row gap-4 p-3 bg-white" style={{ overflowX: "auto", whiteSpace: "nowrap" }}>
          {rows[0]?.map((item) => (
            <div
              key={item.id}
              className="item-card text-center p-2"
              style={{
                minWidth: "180px",
                cursor: "pointer",
                border: "1px solid #eee",
                borderRadius: "8px",
                background: "#fafafa",
              }}
            >
              <Link to={'product/'+item.id}>
                <img
                src={item.image}
                alt={item.title}
                className="img-fluid"
                style={{ height: "150px", width: "100%", objectFit: "contain" }}
              />
              </Link>
              <p
                className="fw-bold mt-2"
                style={{
                  fontSize: "14px",
                  whiteSpace: "normal",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  minHeight: "40px",
                }}
              >
                {item.title}
              </p>
              <span style={{ color: "green", fontWeight: "bold" }}>Price: ₹{item.price}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="row-label text-center">
          <strong><h3>men's clothing</h3></strong>
        </div>

      <div className="adv mx-5 my-5 bg-white">
      <div id="adCarousel" className="carousel slide" data-bs-ride="carousel">
        
       
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#adCarousel"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#adCarousel"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#adCarousel"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>

        
        <div className="carousel-inner">
          <div className="carousel-item active">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <img
                src="https://akm-img-a-in.tosshub.com/indiatoday/images/story/202109/flipkart-big-billion-days-sale.jpg"
                className="d-block w-100"
                alt="Ad 1"
                height={300}
              />
            </a>
          </div>

          <div className="carousel-item">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <img
                src="https://cdn.dribbble.com/userupload/10608480/file/original-2286c207033c127c7748fc391e852e75.png?resize=752x&vertical=center"
                className="d-block w-100"
                alt="Ad 2"
                height={300}
              />
            </a>
          </div>

          <div className="carousel-item">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <img
                src="https://media.fashionnetwork.com/cdn-cgi/image/format=auto/m/9bbd/9239/870e/e447/99b3/8373/ab91/11fa/889e/3896/3896.jpeg"
                className="d-block w-100"
                alt="Ad 3"
                height={300}
              />
            </a>
          </div>
        </div>

        
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#adCarousel"
          data-bs-slide="prev"
           
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#adCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>

      </div>
    </div>

      
      <div className="row mb-5 mt-5">
        <div className="row-label mb-2 text-center">
          <strong><h3>jewelery</h3></strong>
        </div>
        <div className="d-flex flex-row gap-4 p-3 bg-white" style={{ overflowX: "auto", whiteSpace: "nowrap" }}>
          {rows[1]?.map((item) => (
            <div
              key={item.id}
              className="item-card text-center p-2"
              style={{
                minWidth: "180px",
                cursor: "pointer",
                border: "1px solid #eee",
                borderRadius: "8px",
                background: "#fafafa",
              }}
            >
              <Link to={'product/'+item.id}>
                 <img
                src={item.image}
                alt={item.title}
                className="img-fluid"
                style={{ height: "150px", width: "100%", objectFit: "contain" }}
              />
              </Link>
              
              <p
                className="fw-bold mt-2"
                style={{
                  fontSize: "14px",
                  whiteSpace: "normal",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  minHeight: "40px",
                }}
              >
                {item.title}
              </p>
              <span style={{ color: "green", fontWeight: "bold" }}>Price: ₹{item.price}</span>
            </div>
          ))}
        </div>
      </div>

     
      <div className="row mb-5 mt-5">
        <div className="row-label mb-2 text-center">
          <strong><h3>electronics</h3></strong>
        </div>
        <div className="d-flex flex-row gap-4 p-3 bg-white" style={{ overflowX: "auto", whiteSpace: "nowrap" }}>
          {rows[2]?.map((item) => (
            <div
              key={item.id}
              className="item-card text-center p-2"
              style={{
                minWidth: "180px",
                cursor: "pointer",
                border: "1px solid #eee",
                borderRadius: "8px",
                background: "#fafafa",
              }}
            >
              <Link to={'product/'+item.id}>
                 <img
                src={item.image}
                alt={item.title}
                className="img-fluid"
                style={{ height: "150px", width: "100%", objectFit: "contain" }}
              />
              </Link>
              
              <p
                className="fw-bold mt-2"
                style={{
                  fontSize: "14px",
                  whiteSpace: "normal",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  minHeight: "40px",
                }}
              >
                {item.title}
              </p>
              <span style={{ color: "green", fontWeight: "bold" }}>Price: ₹{item.price}</span>
            </div>
          ))}
        </div>
      </div>
      <div class="banner my-5 mx-5 bg-white">
            <img src="https://cdn.zeebiz.com/sites/default/files/styles/zeebiz_850x478/public/2021/11/02/164736-flipkart-bannerflipkart-twitter.jpg"
                alt="" width="100%" height="250em"/>
        </div>

    
      <div className="row mb-5 mt-5">
        <div className="row-label mb-2 text-center">
          <strong><h3>women's clothing</h3></strong>
        </div>
        <div className="d-flex flex-row gap-4 p-3 bg-white" style={{ overflowX: "auto", whiteSpace: "nowrap" }}>
          {rows[3]?.map((item) => (
            <div
              key={item.id}
              className="item-card text-center p-2"
              style={{
                minWidth: "180px",
                cursor: "pointer",
                border: "1px solid #eee",
                borderRadius: "8px",
                background: "#fafafa",
              }}
            >
              <Link to={'product/'+item.id}>
                 <img
                src={item.image}
                alt={item.title}
                className="img-fluid"
                style={{ height: "150px", width: "100%", objectFit: "contain" }}
              />
              </Link>
              
              <p
                className="fw-bold mt-2"
                style={{
                  fontSize: "14px",
                  whiteSpace: "normal",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  minHeight: "40px",
                }}
              >
                {item.title}
              </p>
              <span style={{ color: "green", fontWeight: "bold" }}>Price: ₹{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Body;
