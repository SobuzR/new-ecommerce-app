import React, { useState } from "react";
import { AiOutlineDelete } from "react-icons/ai";
import "./style/AddToCard.css";
import { useLocation } from "react-router";

const AddToCart = () => {
  const { state } = useLocation();
  const [cartData, setCartData] = useState(state);
  const [quantity, setQuantity] = useState(1);

  if (!cartData) {
    return <h4 className='No_Product'>No Product in Cart</h4>;
  }

  const { images, price } = cartData;

  const handleIncrease = () => setQuantity((prev) => prev + 1);

  const handleDecrease = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleDelete = () => {
    setCartData(null); // You can also trigger a remove from global/cart state here
  };

  return (
    <div className='add-to-cart-content'>
      <div className='add-to-cart'>
        <div className='cart-item'>
          <div>
            <img className='cart-img' src={images} alt='product' />
          </div>
          <div className='cart-controls'>
            <button onClick={handleDecrease}>-</button>
            <h6>{quantity}</h6>
            <button onClick={handleIncrease}>+</button>
          </div>
          <div className='total-price'>
            <h4>Total: ${price * quantity}</h4>
          </div>
        </div>
      </div>
      <div className='delete-button' onClick={handleDelete}>
        <AiOutlineDelete />
      </div>
    </div>
  );
};

export default AddToCart;
