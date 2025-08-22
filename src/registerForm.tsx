import axios from "axios";
import { useState } from "react";

function RegisterForm() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const finalData = {
        name,
        email,
        password,
    };
    axios
    .post("http://localhost:3000/users/create", finalData)
        .then(response => {
            alert ("User registered successfully!");
        })
        .catch ((error) => {
          const errors = error.response?.data?.message || "An error occured"
          alert(errors);
        });      
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-blue-50">
      {/* Card */}
      <div className="flex w-full max-w-4xl rounded-2xl bg-white shadow-lg overflow-hidden">
        
        {/* Left Illustration */}
        <div className="hidden md:flex md:w-1/2 items-center justify-center bg-gray-50 p-6">
          <img
            src="https://www.letsbot.io/wp-content/uploads/2020/03/about-main-img-two.svg"
            alt="Register Illustration"
            className="max-h-80 object-contain"
          />
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 p-10">
          <h1 className="text-4xl font-bold text-indigo-500 text-center"> Create Account </h1>
          <p className="text-gray-500 text-center mb-6 mt-2">Register to Continue</p>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block font-semibold text-gray-700 mb-1">
                Name:
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={name}
                onChange={handleNameChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-800 focus:border-indigo-500 focus:ring focus:ring-indigo-200 outline-none"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block font-semibold text-gray-700 mb-1">Email:</label>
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
              <label htmlFor="password" className="block font-semibold text-gray-700 mb-1">Password:</label>
              <input
                type="password"
                name="search_password"
                placeholder="Enter your password"
                value={password}
                onChange={handlePasswordChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-800 focus:border-indigo-500 focus:ring focus:ring-indigo-200 outline-none"
                required
              />
            </div>

            <button type="submit"
             className="w-full rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 py-2 text-white font-semibold shadow-md hover:opacity-90 transition">
              Register
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <a href="/login" className="text-indigo-600 font-semibold hover:underline">
              Log in
            </a>
          </p>
        </div>
    </div>
  </div>
  );
}
export default RegisterForm;