import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    navigate("/auth");
  };

  return (
    <div className="h-[100%] bg-green-300 flex items-center justify-end px-4 gap-4">
      <div onClick={handleLogout} className="cursor-pointer">
        <h1 className="text-black text-lg">LogOut</h1>
      </div>
    </div>
  );
};

export default Header;
