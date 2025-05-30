import React from "react";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail, MdOutlineMail } from "react-icons/md";

const Footer = () => {
  return (
    <footer className='footer'>
      <div className='footer_content'>
        <div>
          <p>© {new Date().getFullYear()} E_Shop. All rights reserved.</p>
        </div>

        <ul className='media_links'>
          <li>
            <a href='#'>
              <FaFacebook className='footer_icon' />
            </a>
          </li>
          <li>
            <a href='#'>
              <MdEmail className='footer_icon' />
            </a>
          </li>
          <li>
            <a href='#'>
              <FaGithub className='footer_icon' />
            </a>
          </li>
          <li>
            <a href='#'>
              <FaLinkedin className='footer_icon' />
            </a>
          </li>
        </ul>

        <div className='footer_contact'>
          <input type='email' placeholder='Enter your email' />
          <MdOutlineMail className='input_icon' />
          <h5>HELP</h5>
          <p>Contact: +9991254264</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
