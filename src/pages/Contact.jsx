import React from "react";
import { Mail, Instagram, Facebook } from "lucide-react";
import contactImg from "../assets/contact-character.png"; 

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pink-50 text-gray-800 p-6">
      <h1 className="text-4xl font-bold mb-6 text-pink-600">
        Get in Touch ˗ˏˋ ꒰ ✉︎ ꒱ ˎˊ˗
      </h1>

      <p className="text-center max-w-lg mb-8">
        I’m just a message away — let’s connect and create something great!
      </p>

      <div className="flex flex-col md:flex-row items-center gap-10">
       
        <img
          src={contactImg}
          alt="Rhayzel Character"
          className="w-[300px] md:w-[500px] rounded-2xl drop-shadow-lg hover:scale-105 transition duration-300"
        />

        
        <div className="flex flex-col gap-6">
          <a
            href="mailto:rhayzelaquino13@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white shadow-md hover:bg-pink-100 rounded-2xl px-6 py-4 transition duration-300"
          >
            <Mail className="text-pink-500" />
            <span className="font-medium">Email Me</span>
          </a>

          <a
            href="https://www.instagram.com/lerhyzx?igsh=MW9yb3l6Nmlma2phMQ=="
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white shadow-md hover:bg-pink-100 rounded-2xl px-6 py-4 transition duration-300"
          >
            <Instagram className="text-pink-500" />
            <span className="font-medium">Instagram</span>
          </a>

          <a
            href="https://www.facebook.com/share/16ejqybENr/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white shadow-md hover:bg-pink-100 rounded-2xl px-6 py-4 transition duration-300"
          >
            <Facebook className="text-pink-500" />
            <span className="font-medium">Facebook</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
