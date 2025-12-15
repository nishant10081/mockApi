import React, { useState } from "react";
import Input from "../Components/Input/Input";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ Email: "", Password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    let err = {};
    if (!formData.Email.trim()) err.Email = "Email is required";
    if (!formData.Password) err.Password = "Password is required";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) =>
        u.Email === formData.Email && u.Password === formData.Password
    );

    if (!user) {
      setErrors({
        Email: "Invalid credentials",
        Password: "Invalid credentials",
      });
      return;
    }

    localStorage.setItem("isLoggedIn", "true");
    navigate("/dashboard");
  };

  return (
    <div>
      <Input label="Email" name="Email" value={formData.Email} onChange={handleChange} error={errors.Email} required />
      <Input label="Password" type="password" name="Password" value={formData.Password} onChange={handleChange} error={errors.Password} required />

      <button onClick={handleSubmit} className="w-full h-[40px] bg-green-400 rounded-md">
        SignIn
      </button>
    </div>
  );
};

export default SignIn;
