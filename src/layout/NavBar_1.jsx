import React, { useEffect, useState } from "react";
import "../Components/style/Navbar_1.css";
import { Link, useNavigate } from "react-router";
import Logo from "../assets/img/Logo.png";
import { FaTimes, FaUserAlt } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { BsCart4, BsSearch } from "react-icons/bs";

const NavBar_1 = ({ onSearch }) => {
  const navigate = useNavigate();
  const [menu, setMenu] = useState(false);
  const [searchBar, setSearchBar] = useState("");
  const handleToggleMenu = () => {
    setMenu(!menu);
  };
  const handleSearchBar = (e) => {
    e.preventDefault();
    onSearch(searchBar);
    navigate("./");
  };
  useEffect(() => {}, [onSearch]);

  const handelUserProfile = () => {
    navigate("/dashboart/user/profile");
  };

  return (
    <header>
      <nav>
        <div className='logo'>
          <Link to='/' className='nav_img'>
            <img src={Logo} alt='' className='logo' />
            <h1>E_Shop</h1>
          </Link>
        </div>{" "}
        <div className={`nav_link ${menu ? "show" : ""}`}>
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
        </div>
        <div className={`searce_bar ${menu ? "show" : ""}`}>
          <form className='nav_search_Bar' onSubmit={handleSearchBar}>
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
        <div className='login'>
          <FaUserAlt className='login_icon' onClick={handelUserProfile} />
          <Link to='/sing-in' className='Link'>
            Login
          </Link>
        </div>
        <div className='add_to_card'>
          <Link to='/card' className='add_cad'>
            {" "}
            <h3>0</h3>
            <BsCart4 />
          </Link>
        </div>
        <div className='menu_togle' onClick={handleToggleMenu}>
          {menu ? (
            <FaTimes className='menu' /> // Show close icon when menu is open
          ) : (
            <GiHamburgerMenu className='menu' /> // Show hamburger when menu is closed
          )}
        </div>
      </nav>
    </header>
  );
};

export default NavBar_1;
