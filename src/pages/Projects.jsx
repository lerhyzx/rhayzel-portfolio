import React from "react";

export default function Projects() {
  const projects = [
    {
      title: "⋆☕︎˖ Aroma (Coffee Website) 𓎩 ‧₊˚ ⋅",
      description:
        "First ever product homepage I made. It consists of different kinds of coffees, prices, info, and contacts.",
      image: "/images/aroma.png",
      link: "https://lerhyzx.github.io/rhyz/",
    },
    {
      title: "❀˖ ° Responsive Navigation Bar ✿˖˚ ",
      description:
        "An enhanced navigation bar of mine — more aesthetically pleasing, smooth transitions, and responsive.",
      image: "/images/navbar.png",
      link: "https://lerhyzx.github.io/responsivenavbar/",
    },
  ];

  return (
    <section className="min-h-screen bg-pink-50 py-20 px-6 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-pink-600 mb-10">°❀⋆.ೃ࿔*:My Projects･°❀⋆.ೃ࿔*:･</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
        {projects.map((p, i) => (
          <article
            key={i}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-pink-200 transition-transform transform hover:-translate-y-1 flex flex-col"
          >
            <div className="rounded-lg overflow-hidden mb-4 bg-pink-50 flex items-center justify-center h-[220px]">
              <img src={p.image} alt={p.title} className="max-h-full object-contain" />
            </div>

            <h2 className="text-2xl font-semibold text-pink-500 mb-2">{p.title}</h2>
            <p className="text-gray-700 mb-4">{p.description}</p>

            <div className="mt-auto flex items-center justify-between">
              <span className="text-sm text-gray-500"></span>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-pink-400 text-white px-4 py-2 rounded-full hover:bg-pink-500 transition"
              >
                View Project
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
