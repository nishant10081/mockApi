import React, { useState } from "react";
import Input from "../Components/Input/Input";

const SignUp = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    FullName: "",
    Email: "",
    Password: "",
    ConfirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    let err = {};

    if (!formData.FullName.trim()) err.FullName = "Full name is required";
    if (!formData.Email.trim()) err.Email = "Email is required";
    if (!formData.Password) err.Password = "Password is required";
    if (formData.Password !== formData.ConfirmPassword)
      err.ConfirmPassword = "Passwords do not match";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({
      Email: formData.Email,
      Password: formData.Password,
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("SignUp successful. Please SignIn.");
    onSuccess();
  };

  return (
    <div>
      <Input label="Full Name" name="FullName" value={formData.FullName} onChange={handleChange} error={errors.FullName} required />
      <Input label="Email" name="Email" value={formData.Email} onChange={handleChange} error={errors.Email} required />
      <Input label="Password" type="password" name="Password" value={formData.Password} onChange={handleChange} error={errors.Password} required />
      <Input label="Confirm Password" type="password" name="ConfirmPassword" value={formData.ConfirmPassword} onChange={handleChange} error={errors.ConfirmPassword} required />

      <button onClick={handleSubmit} className="w-full h-[40px] bg-green-400 rounded-md">
        SignUp
      </button>
    </div>
  );
};

export default SignUp;
