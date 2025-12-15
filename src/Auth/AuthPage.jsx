import React, { useState } from "react";
import SignIn from "./SignIn";
import SignUp from "./SignUp";

const AuthPage = () => {
  const [login, setLogin] = useState(true);

  return (
    <div className="flex justify-center items-center w-full h-[100vh]">
      <div className="w-[400px] border border-green-300 rounded-sm p-4">
        <h2 className="text-center mb-4 h-[40px]">{login ? "Sign In" : "Sign Up"}</h2>

        {login ? (
          <SignIn />
        ) : (
          <SignUp onSuccess={() => setLogin(true)} />
        )}

        <p className="mt-3 text-center text-sm">
          {login ? (
            <>
              Don’t have an account?{" "}
              <span onClick={() => setLogin(false)} className="text-blue-500 cursor-pointer">
                SignUp
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span onClick={() => setLogin(true)} className="text-blue-500 cursor-pointer">
                SignIn
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
