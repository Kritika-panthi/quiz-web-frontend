import axios from "axios";
import { useContext, useState } from "react";
import { AuthContext, type AuthContextType } from "../App";

function LoginPage(){
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const { isAuth, setAuthState} = useContext<AuthContextType>(AuthContext);

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    };
    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const finalData = {
        email,
        password,
    };
    
    axios
    .post("http://localhost:3000/users/login", finalData)
        .then(response => {
          const accesstoken = response?.data?.accessToken; 
          localStorage.setItem("accessToken", accesstoken)

          setAuthState((prev) => ({
            ...prev,
            isAuth: true,
        }));
        window.location.href = "/"

            //alert ("User LoggedIn successfully!");
          })

        .catch ((error) => {
          console.log("error => ", error);
          const errors = error.response?.data?.message || "An error occured";
          alert(errors);
        });      
    };

    return(
      <div className="flex min-h-screen items-center justify-center bg-blue-50">
        <div className="flex w-full max-w-4xl rounded-2xl bg-white shadow-lg overflow-hidden">

          {/* Left side - Illustration */}
        <div className="hidden md:flex md:w-1/2 items-center justify-center bg-gray-50 p-6">
          <img
            src="https://www.letsbot.io/wp-content/uploads/2020/03/services-img-one.svg" 
            alt="Login"
            className="max-h-80 object-contain"
          />
        </div>

        <div className="w-full md:w-1/2 p-10">
          <h1 className="text-4xl font-bold text-indigo-500 text-center"> Welcome Back </h1>
          <p className="text-gray-500 text-center mb-6 mt-2">Sign in to your account</p>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1"
              >Email:</label>

              <input
                type="email"
                name="search_email"
                placeholder="Enter your email"
                value={email}
                onChange={handleEmailChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-800 focus:border-indigo-500 focus:ring focus:ring-indigo-200 outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1"
              >Password:</label>
              <input
                type="password"
                name="search_password"
                placeholder="Enter your password"
                value={password}
                onChange={handlePasswordChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-800 focus:border-indigo-500 focus:ring focus:ring-indigo-200 outline-none"
                required
              />
              <div className="text-right mt-2">
              <a
                href="#"
                className="text-sm text-indigo-600 hover:underline"
              >
                Forgot your password?
              </a>
            </div>
          </div>
        

            <button type="submit" 
              className="w-full rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 py-2 text-white font-semibold shadow-md hover:opacity-90 transition">
              SIGN IN </button>
          </form>

           <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{" "}
          <a href="/register" className="text-indigo-600 font-semibold hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
    </div>
    );
}
export default LoginPage;