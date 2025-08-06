import React from 'react'
import lightLogo from '../../../assets/logo-light.png'
import { Link } from 'react-router-dom'
export default function DarkFooter() {
  return (
    <>
    <div className="footer bg-dark text-white ">
      <div className="container py-5">
       
        <div className="row mt-md-4  ">
          <div className="col-12  col-md-6 col-lg-3 text-center text-lg-start">
            <img src={lightLogo} className='w-75 img-fluid ms-0 ps-0' alt="" />
          </div>
          {/* information */}
          <div className="col-12 col-md-6 col-lg-3 text-center text-lg-start pt-5 ">
            <h5 style={{ fontFamily: 'fantasy' }}>Information</h5>
            <Link to="/" className="col-12 mt-2 darkCustom-button nav-link text-center text-lg-start ">
              <span className="icon">&gt;</span>
              <span className='btnText'>Home</span>
            </Link>
           
            <Link to="/about" className=" col-12 mt-2 darkCustom-button nav-link text-center text-lg-start ">
              <span className="icon">&gt;</span>
              <span className='btnText'>About Us</span>
            </Link>
           
            <Link to="/contact" className="col-12 mt-2 darkCustom-button nav-link text-center text-lg-start">
              <span className="icon">&gt;</span>
              <span className='btnText'>Contact Us</span>
            </Link>

          </div>
          {/* top Items */}
          <div className="col-12 col-md-6 col-lg-3 text-center text-lg-start pt-5">
            <h5 style={{ fontFamily: 'fantasy' }}>Top Items</h5>
            <Link to="/cards-local" className="col-12 mt-2 darkCustom-button nav-link text-center text-lg-start">
              <span className="icon">&gt;</span>
              <span className='btnText'>Watches</span>
            </Link>
            <Link to="/cards-local" className="col-12 mt-2 darkCustom-button nav-link text-center text-lg-start">
              <span className="icon">&gt;</span>
              <span className='btnText'>Airpods</span>
            </Link>
            <Link to="/cards-local" className="col-12 mt-2 darkCustom-button nav-link text-center text-lg-start ">
              <span className="icon">&gt;</span>
              <span className='btnText'>Head Phones</span>
            </Link>
          </div>
        
          {/* social media */}
          <div className="col-12 col-md-6 col-lg-3 text-center text-lg-start pt-5">
            <h5 style={{ fontFamily: 'fantasy' }}>Social Media</h5>
            {/* <div className="row"> */}
            <span className=' btn  facebook d-inline-block my-2 '><i className="fa-brands  fa-facebook-f"></i></span>
            <span className=' ms-2 btn  d-inline-block pinterest '><i className="fa-brands fa-pinterest-p"></i></span>
            <span className=' ms-2 btn google d-inline-block  '><i className="fa-brands fa-google"></i></span>
            <span className=' ms-2 btn twitter d-inline-block  '><i className="fa-brands fa-twitter"></i></span>
            <p className='pt-2'>Signup and get exclusive offers and coupon codes</p>
            <Link to="/auth/register" className="zoom-button nav-link ">
              Sign Up
              {/* <span className="zoom-overlay"></span> */}
            </Link>

            {/* </div> */}
          </div>
        </div>
        <div className="row mt-5">
          <div className="col mt-lg-4 text-center text-lg-end ">

            <div className="col-12 col-md-auto  btn darkBtnPrivacy px-0">Privacy Policy</div>
            <div className="col-12 col-md-auto btn darkBtnPrivacy ">Refund Policy</div>
            <div className="col-12 col-md-auto btn darkBtnPrivacy ">Cookie Policy</div>
            <div className="col-12 col-md-auto btn darkBtnPrivacy ">Terms & Conditions</div>

          </div>
          
        </div>
        <hr />
        <p className='text-center text-lg-end mb-0 text-white'>Coptright &copy; 2024 . All Right Reserved</p>
      </div>
    </div>

    </>
  )
}
