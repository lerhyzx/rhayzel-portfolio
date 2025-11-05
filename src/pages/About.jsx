import React, { useState } from "react";
import { Button } from "@/components/ui/button";

function About() {
  const skills = [
    {
      title: "Creativity",
      description:
        "I bring a strong sense of creativity to my projects, designing visually appealing and intuitive web experiences that engage users and stand out.",
    },
    {
      title: "Technical Proficiency",
      description:
        "I am proficient in modern web technologies like Javascript, StyleCss, HTML and etc., building responsive and dynamic websites with clean, efficient code.",
    },
    {
      title: "Problem-Solving & Adaptability",
      description:
        "I excel at problem-solving and quickly adapting to new challenges, debugging issues effectively, and learning new tools or frameworks to deliver reliable solutions.",
    },
  ];

  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % skills.length);
  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + skills.length) % skills.length);

  return (
    <section
      id="about"
      className="flex flex-col items-center justify-center min-h-screen bg-pink-50 text-center px-6 py-20"
    >
<div className="max-w-2xl text-center mb-12">
        <h1 className="text-4xl font-bold text-pink-600 mb-4">୨ৎ About Me ୨ৎ</h1>
        <p className="text-lg leading-relaxed">
          Hi! I’m Rhayzel — a passionate and creative web developer who loves 
          bringing ideas to life through clean design and modern code. 
          My goal is to build interactive, aesthetic, and user-friendly web 
          experiences that reflect both functionality and personality; I also loves cats ₍^. .^₎Ⳋ. 
        </p>
      </div>
      
      <div className="relative bg-white shadow-lg rounded-2xl p-8 max-w-xl w-full transition-all duration-500 border border-pink-200">
        <h3 className="text-2xl font-semibold text-pink-600 mb-4">
          {skills[index].title}
        </h3>
        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          {skills[index].description}
        </p>

        <div className="flex justify-between mt-4">
          <Button
            variant="outline"
            onClick={prevSlide}
            className="bg-pink-100 hover:bg-pink-200 text-pink-700 rounded-full shadow-sm px-6 py-2 transition-all duration-300"
          >
            ⁠・❥・ Previous
          </Button>
          <Button
            variant="outline"
            onClick={nextSlide}
            className="bg-pink-100 hover:bg-pink-200 text-pink-700 rounded-full shadow-sm px-6 py-2 transition-all duration-300"
          >
            Next ・❥・
          </Button>
        </div>
      </div>

      <div className="flex mt-6 space-x-2">
        {skills.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full ${
              i === index ? "bg-pink-500" : "bg-pink-200"
            } transition-all duration-300`}
          ></div>
        ))}
      </div>
    </section>
  );
}

export default About;
