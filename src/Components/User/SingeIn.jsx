import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";

const SingeIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [logon, setLogon] = useState(false);
  const location = useLocation();

  const { formInput } = location.state || {};
  // const {email,password}=formInput
  const navigate = useNavigate();

  const handelFormSubmit = (event) => {
    event.preventDefault();
    setLogon(true);

    if (formInput.email === email && formInput.password === password) {
      navigate("/dashboart/user/profile", {
        state: { formInput },
      });
    }
  };

  // console.log(formInput);
  return (
    <div className='form_conteniar'>
      <form onSubmit={handelFormSubmit} className='Form_cad'>
        <h1>Login</h1>
        <div>
          {" "}
          <input
            className='form_input'
            type='email'
            placeholder='Enter your email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <input
            className='form_input'
            type='password'
            placeholder='Enter your Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button className='form_button' type='submit'>
          Submit
        </button>
        <Link to='/registing' className='registing'>
          {" "}
          Registration
        </Link>
      </form>
    </div>
  );
};

export default SingeIn;
