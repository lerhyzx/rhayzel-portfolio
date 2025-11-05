import React from "react";
import { useNavigate } from "react-router-dom";
import heroImg from "../assets/me.png"; 


const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-pink-50 text-gray-800 p-6">
      
      <div className="text-center md:text-left max-w-lg space-y-6">
        <h1 className="text-5xl font-bold text-pink-600">Hi, I’m Rhayzel Aquino ⋆˚✿˖°</h1>
        <p className="text-lg">
          I'm a third-year computer science student. An enthusiastic student of web development and design who possesses Technical proficiency, Creativity, and Problem-Solving & Adaptability. ✦
        </p>

        <div className="flex justify-center md:justify-start gap-4">
          
          <button
            onClick={() => navigate("/projects")}
            className="bg-pink-500 text-white px-6 py-3 rounded-2xl hover:bg-pink-400 transition duration-300 shadow-md"
          >
            View Projects
          </button>

          <button
            onClick={() => navigate("/contact")}
            className="bg-white border-2 border-pink-400 text-pink-500 px-6 py-3 rounded-2xl hover:bg-pink-100 transition duration-300 shadow-md"
          >
            Contact Me
          </button>
        </div>
      </div>

      
      <img
        src={heroImg}
        alt="Rhayzel Character"
        className="w-[300px] md:w-[500px] mt-8 md:mt-0 hover:scale-105 transition duration-300"
      />
    </div>
  );
};

export default Home;
