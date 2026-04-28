import React, { useState } from "react";

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

 
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };


  const validate = () => {
    let newErrors = {};

   
    if (formData.username.length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    }

   
    if (!formData.email.includes("@")) {
      newErrors.email = "Please enter a valid email containing '@'";
    }

   
    if (formData.password.length < 8) {
      newErrors.password = "Password is too short (minimum 8 characters)";
    }

    return newErrors;
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert("Form submitted successfully ✅");
    }
  };

  return (
    <div className="container">
      <h2>Create an Account</h2>

      <form onSubmit={handleSubmit}>
        
        
        <label>Username:</label>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
        />
        {errors.username && <p className="error">{errors.username}</p>}

        
        <label>Email:</label>
        <input
          type="text"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        
        <label>Password:</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default RegisterForm;