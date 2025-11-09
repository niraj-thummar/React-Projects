import React from 'react'
import { Link } from 'react-router-dom'


function Navbar() {
  return (
   <nav className="navbar navbar-expand-lg" id="navbar">
            <div className="container-fluid">
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false"
                    aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
                    <img src="data:image/png;base64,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" alt="logo" id="imgLogo"/>

                    <form className="d-flex" role="search">
                        <button className="btn btn-outline-success" type="submit" id="srcBtn"><i
                                className="fa-solid fa-magnifying-glass"></i></button>
                        <input id="srcBar" className="form-control me-2" type="search"
                            placeholder="Search for Products, Brands and More" aria-label="Search" />
                    </form>

                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <ul className="navbar-nav">
                                <li className="nav-item dropdown ">
                                    <button className="btn dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false"
                                        style={{ marginLeft: "2em" }}>
                                        <i className="fa-regular fa-user"></i> Login
                                    </button>
                                    <ul className="dropdown-menu" style={{ width: "300px" }}>
                                        <label htmlFor="signUp" className="fw-bold ms-2">New Costomer?</label>
                                        <Link to="/signUp" id="signUp" className="ms-5 text-primary">Sign Up</Link>
                                        <br/><hr/>
                                        <li><Link to={'/profile'} className="dropdown-item" ><i className="fa-solid fa-user pb-3"></i>&nbsp;My Profile</Link></li>
                                        <li><Link to={'/pluse'} className="dropdown-item"><i className="fa-solid fa-plus pb-3"></i>&nbsp;Flipkart plus zone</Link></li>
                                        <li><a className="dropdown-item" href="#"><i className="fa-solid fa-box pb-3"></i>&nbsp;orders</a></li>
                                        <li><a className="dropdown-item" href="#"><i className="fa-solid fa-heart pb-3"></i>&nbsp;wishlist</a></li>
                                        <li><a className="dropdown-item" href="#"><i className="fa-solid fa-gift pb-3"></i>&nbsp;Reward</a></li>
                                        <li><a className="dropdown-item" href="#"><i className="fa-solid fa-credit-card pb-3"></i>&nbsp;Gift cards</a></li>
                                    </ul>
                                </li>
                                <li className="nav-item" style={{ marginLeft: "2em" }}>
                                    <Link to={'/cart'} className="nav-link"> <i className="fa-solid fa-cart-shopping"></i></Link>
                                </li>
                                <li className="nav-item" style={{ marginLeft: "2em" }}>
                                    <a className="nav-link" href="#"><i className="fa-solid fa-store"></i></a>
                                </li>
                                <li className="nav-item" style={{ marginLeft: "2em" }}>
                                    <a className="nav-link" href="#">&#8942;</a>
                                </li>
                            </ul>
                        </li>
                    </ul>

                </div>
            </div>
        </nav>
  )
}

export default Navbar
