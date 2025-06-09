import React from "react";
import { Link, useNavigate } from "react-router";

const Prodact = ({ prodact }) => {
  const naviget = useNavigate();
  // console.log(prodact);
  const { title, images, price, rating, category } = prodact;
  const handelAddToCard = (prodact) => {
    naviget("./card");
  };
  return (
    <Link to='/prodactDetails' className='details_pages' state={prodact}>
      {" "}
      <div className='cad'>
        <div className='image'>
          <img src={images} alt={category.name} />
        </div>
        <h1>
          <span>Name : </span>
          {title}
        </h1>
        <h3>
          <span>Price : </span>${price}
        </h3>
        <p>
          <span>Rating : </span>
          {rating}
        </p>

        <div className='add_button'>
          <button
            className='Add_To_button'
            onClick={() => handelAddToCard(prodact)}
          >
            Add to cad
          </button>
        </div>
      </div>
    </Link>
  );
};

export default Prodact;
