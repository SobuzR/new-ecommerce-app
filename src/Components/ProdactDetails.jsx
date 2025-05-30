import React from "react";
import { Link, useLocation } from "react-router";
import "./style/ProdactDetails.css";
const ProdactDetails = () => {
  const { state } = useLocation();
  const { category, images, price, description, title, meta } = state;

  return (
    <div className='ProdactDetails_cart_body'>
      <div className='ProdactDetails_cart'>
        <div className='image_crat'>
          <img
            src={images[0]}
            alt={category.name}
            className='crat_details_img'
          />
        </div>
        <h1>
          <span>Name : </span>
          {category}
        </h1>
        <h3>
          <span>Title : </span>
          {title}
        </h3>
        <p>
          {" "}
          <span>Description : </span>
          {description}
        </p>
        <p>
          <span>Price : </span>${price}
        </p>
        <p>
          <span>Created At: </span>
          {new Date(meta.createdAt).toLocaleDateString()}
        </p>
        <Link to='/card' state={state} className='add-to-cart-button'>
          Add to Cart
        </Link>
      </div>
    </div>
  );
};

export default ProdactDetails;
