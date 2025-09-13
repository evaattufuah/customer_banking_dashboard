import React from 'react'
import Layout from "../Layout";
import { useState } from 'react';
const SignOut = () => {
  
  const [isDarkMode, setDarkMode] = useState(false);
  const toggleDarkMode = () => {
    setDarkMode(!isDarkMode);
  };


  return (
    <Layout>
      <div
        className={`min-h-screen transition-colors duration-300 ${
          isDarkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
        }`}
      >
        <h1 className="text-3xl font-bold mb-6">
          {isDarkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </h1>
        <p className="text-lg mb-8">
          The current mode is: <strong>{isDarkMode ? "Dark" : "Light"}</strong>
        </p>
        <button
          onClick={toggleDarkMode}
          className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
            isDarkMode
              ? "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
              : "bg-gray-800 text-white hover:bg-gray-700"
          }`}
        >
          {isDarkMode ? "show light mood" : "show dark mood"}
        </button>
      </div>

      <div
        className={`mt-8 p-4 rounded-lg 
          ${isDarkMode ? "bg-gray-800" : "bg-gray-100"}`}
      >
        <p>This box also changes appearance based on the theme!</p>
      </div>
      
    </Layout>
  );
}

export default SignOut

        {/* <h2>Simple Counter</h2> {`eee${isloading ? "dark" : "hello"}`}
        <button onClick={darkmode} classname {`isloading ? "":`}></button>
        <h1>{count}</h1>
        <button onClick={Add}> add</button>
        <button onClick={Minu}> minu</button>
        <button onClick={rest}> rest</button>
        <button onClick={handle}> alert</button> */}
        // const [count, setCount] = useState(0)
  // const Add = () => {
  //   setCount(count + 1);
  // };
  // const Minu = () => {
  //   setCount(count - 1);
  // };
  // const rest = () => {
  //   setCount(0);
  // };
  // const handle = () => {
  //   alert('hello')
    
  // };