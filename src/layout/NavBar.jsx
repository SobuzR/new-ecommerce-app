import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { BsCart4, BsSearch } from "react-icons/bs";
import { FaTimes, FaUserAlt } from "react-icons/fa";
import Logo from "../assets/img/Logo.png";
import { GiHamburgerMenu } from "react-icons/gi";

import "./NavBar.css";

const NavBar = ({ onSearch }) => {
  const [searchBar, setSearchBar] = useState("");
  const [menuToggle, setMenuToggle] = useState(false);
  // console.log(menuToggle);

  const handleToggleShowMenu = () => setMenuToggle(true);
  const handleToggleHidenMenu = () => setMenuToggle(false);
  const handleToggleMenu = () => {
    setMenuToggle((prev) => !prev);
  };

  const navigate = useNavigate();

  const handleSearchBar = (e) => {
    e.preventDefault();
    onSearch(searchBar);
    navigate("./");
  };

  const handelUserProfile = () => {
    navigate("/dashboart/user/profile");
  };

  return (
    <>
      <div className='body_nav'>
        <nav className={`navbar ${menuToggle ? "active " : ""}`}>
          <div className='nav_header'>
            <Link to='/' className='nav_title'>
              <img src={Logo} alt='' className='logo' />
              {/* <RxModulzLogo  /> */}
              <h1>E_Shop</h1>
            </Link>
            <div className='menu_toggle' onClick={handleToggleMenu}>
              {menuToggle ? (
                <FaTimes className='menu' /> // Show close icon when menu is open
              ) : (
                <GiHamburgerMenu className='menu' /> // Show hamburger when menu is closed
              )}
            </div>
          </div>
          <div className={`nav_manu ${menuToggle ? "active " : ""}`}>
            <ul>
              <li>
                <Link className='link' to='/'>
                  Prodact
                </Link>
              </li>

              <li>
                <Link className='link' to='abut'>
                  Abut
                </Link>
              </li>
              <li>
                <Link className='link' to='contact'>
                  Contact
                </Link>
              </li>
            </ul>

            <div>
              <div className={`nav_cart ${menuToggle ? "hidden" : ""}`}>
                <form className='nav_searchBar' onSubmit={handleSearchBar}>
                  {" "}
                  <BsSearch className='searchBar_icon' />
                  <input
                    type='text'
                    placeholder='Search_Prodact'
                    value={searchBar}
                    onChange={(e) => setSearchBar(e.target.value)}
                    className='input'
                  />
                  <button className='button' type='submit'>
                    Search
                  </button>
                </form>
              </div>
            </div>
            <div className={`login  ${menuToggle ? "active " : ""}`}>
              <FaUserAlt className='login_icon' onClick={handelUserProfile} />
              <Link to='/sing-in' className='Link'>
                Login
              </Link>
            </div>
            <div className={`Add_Card  ${menuToggle ? "active " : ""} `}>
              {" "}
              <Link to='/card' className='add_cad'>
                {" "}
                <h3>0</h3>
                <BsCart4 />
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
};

export default NavBar;
