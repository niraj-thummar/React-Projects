import React from "react";
import { Link, Outlet } from "react-router-dom";


function Profile() {
    return (
        <>
            <div id="mainDiv" className="d-flex">
                <div id="leftMain">
                    <div id="proPhoto" style={{ backgroundColor: "white", width: 300 }}>
                        <img src="https://media.istockphoto.com/id/1337144146/vector/default-avatar-profile-icon-vector.jpg?s=612x612&w=0&k=20&c=BIbFwuv7FxTWvh5S3vB6bkT0Qv8Vn8N5Ffseq84ClGI="
                            alt="user" height={80} />
                        &nbsp; &nbsp; &nbsp;Hello, Niraj
                    </div>
                    <div id="div" className='mt-3' style={{ backgroundColor: 'white', width: 300, textAlign: 'center' }}>
                        <div id="div1">
                            <Link to={'#'}
                                style={
                                    {
                                        color: 'black',
                                        textDecoration: 'none'
                                    }
                                }>
                                <i class="fa-solid fa-file-import"></i>&nbsp;&nbsp;MY ORDERS {'>>'}</Link>
                            <hr />
                        </div>
                        

                        <div id="div2">
                            <p><i class="fa-solid fa-user"></i>&nbsp;&nbsp;ACCOUNT SETTINGS</p>
                            <ul class="list-group">
                                <Link to={'info'}  style={{textDecoration: 'none'}}><li class="list-group-item">Profile Information</li></Link>
                                <Link to={'#'}  style={{textDecoration: 'none'}}><li class="list-group-item">Manage Addreses</li></Link>
                                <Link to={'panInfo'}  style={{textDecoration: 'none'}}><li class="list-group-item">Pan Card Information</li></Link>
                            </ul>
                        </div>
                        <br />

                        <div id="div3">
                            <p><i class="fa-solid fa-money-check"></i>&nbsp;&nbsp;PAYMENTS</p>
                            <ul class="list-group">
                                <Link to={'#'}  style={{textDecoration: 'none'}}><li class="list-group-item">Gift Card &nbsp;<span style={{color: 'green'}}>₹0</span></li></Link>
                                <Link to={'#'}  style={{textDecoration: 'none'}}><li class="list-group-item">saved UPI</li></Link>
                                <Link to={'#'}  style={{textDecoration: 'none'}}><li class="list-group-item">Saved Cards</li></Link>
                            </ul>
                        </div>
                        <br />

                         <div id="div4">
                            <p><i class="fa-solid fa-money-check-dollar"></i>&nbsp;&nbsp; MY STUFF</p>
                            <ul class="list-group">
                                <Link to={'#'}  style={{textDecoration: 'none'}}><li class="list-group-item">My Coupons</li></Link>
                                <Link to={'#'}  style={{textDecoration: 'none'}}><li class="list-group-item">My Reviews & Ratings</li></Link>
                                <Link to={'#'}  style={{textDecoration: 'none'}}><li class="list-group-item">All Notfications</li></Link>
                                <Link to={'#'}  style={{textDecoration: 'none'}}><li class="list-group-item">My Wishlist</li></Link>
                            </ul>
                        </div>
                        <br />

                        <div id="logout">
                            <button className="btn btn-danger"><i class="fa-solid fa-right-from-bracket"></i>Logout</button>
                        </div>
                        <Link to={'/'} className='btn btn-info mt-3 mb-3'>Back to home</Link>

                    </div>
                </div>
                <div id="rightDiv" className="ms-4" style={{backgroundColor: 'white'}}>
                    <Outlet/>
                </div>
            </div>

        </>
    );
}


export default Profile;
