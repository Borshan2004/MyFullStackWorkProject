import React from 'react';

const Footer = () => {
  return (
    <footer className="flex md:w-full justify-between footer md:p-10 bg-brand-dark text-white border-t-4 border-brand-lapis">
      <nav>
        <h6 className="footer-title text-brand-sky opacity-100">Services</h6> 
        <a className="link link-hover">Room Booking</a>
        <a className="link link-hover">Luxury Suites</a>
        <a className="link link-hover">Corporate Events</a>
      </nav> 
      <nav>
        <h6 className="footer-title text-brand-sky opacity-100">Company</h6> 
        <a className="link link-hover">About us</a>
        <a className="link link-hover">Contact</a>
        <a className="link link-hover">Jobs</a>
      </nav> 
      <nav>
        <h6 className="footer-title text-brand-sky opacity-100">Legal</h6> 
        <a className="link link-hover">Terms of use</a>
        <a className="link link-hover">Privacy policy</a>
        <a className="link link-hover">Cookie policy</a>
      </nav>
      <form>
        <h6 className="footer-title text-brand-sky opacity-100">Newsletter</h6> 
        <fieldset className="form-control w-20 md:w-80">
          <label className="label">
            <span className="label-text text-white">Enter your email address</span>
          </label> 
          <div className="join">
            <input type="text" placeholder="username@site.com" className="input input-bordered join-item text-black" /> 
            <button className="btn w-10 md:w-30 bg-brand-lapis border-none hover:bg-brand-navy text-white join-item">Subscribe</button>
          </div>
        </fieldset>
      </form>
    </footer>
  );
};

export default Footer;