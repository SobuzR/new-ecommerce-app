import React, { useState } from "react";
import Users from "../../UserData/UserLoging";
import { useNavigate } from "react-router";

const Registration = () => {
  const [passwordNotMast, setPasswordNotMast] = useState("");
  const [formInput, setFormInput] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    city: "",
  });

  const navigate = useNavigate();

  const handelChange = (e) => {
    const { name, value } = e.target;
    setFormInput((prevest) => ({ ...prevest, [name]: value }));
  };
  const handelSubmit = (e) => {
    e.preventDefault();
    navigate("/sing-in", {
      state: {
        formInput,
      },
    });
    // console.log(formInput);

    setFormInput({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      city: "",
    });
  };

  return (
    <div className='form-container'>
      <form action='' onSubmit={handelSubmit}>
        <h2>Registration</h2>
        <div>
          <label>Fast Name : </label>
          <input
            type='text'
            name='firstName'
            value={formInput.firstName}
            onChange={handelChange}
            required
          />
        </div>
        <div>
          <label>Last Name : </label>
          <input
            type='text'
            name='lastName'
            value={formInput.lastName}
            onChange={handelChange}
            required
          />
        </div>
        <div>
          <label>Email : </label>
          <input
            type='email'
            name='email'
            value={formInput.email}
            onChange={handelChange}
            required
          />
        </div>
        <div>
          <label>Password : </label>
          <input
            type='password'
            name='password'
            value={formInput.password}
            onChange={handelChange}
            required
          />
        </div>
        <div>
          <label>Confirm Password : </label>
          <input
            type='password'
            name='confirmPassword'
            value={formInput.confirmPassword}
            onChange={handelChange}
            required
          />
        </div>
        {passwordNotMast && (
          <p className='passwordNotMast'>{passwordNotMast}</p>
        )}
        <div>
          <label>City : </label>
          <input
            value={formInput.city}
            onChange={handelChange}
            type='text'
            name='city'
            required
          />
        </div>
        <button type='submit'>Registration</button>
      </form>
    </div>
  );
};

export default Registration;
