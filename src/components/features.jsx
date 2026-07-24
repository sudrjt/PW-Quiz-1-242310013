"use client";
import React, { useState } from "react";

export default function Features() {
  const [hoveredId, setHoveredId] = useState(null);

  // Dynamically mapping data with external image URLs and categories
  const featureData = [
    {
      id: 1,
      title: "Quantum AI Cores",
      category: "Processing",
      image:
        "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80",
      description:
        "Harnessing the power of superposition to solve infinite variables in milliseconds.",
    },
    {
      id: 2,
      title: "Neural Integration",
      category: "Cybernetics",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80",
      description:
        "Seamlessly connect human consciousness with digital mainframes.",
    },
    {
      id: 3,
      title: "Synthetic Androids",
      category: "Robotics",
      image:
        "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80",
      description:
        "Hyper-realistic autonomous robotics designed for deep-space colonization.",
    },
  ];

  return (
    <section id="features" className="features container">
      <h2 style={{ textAlign: "center", fontSize: "2.5rem" }}>
        Core Technologies
      </h2>
      <div className="features-grid">
        {featureData.map((feature) => (
          <div
            key={feature.id}
            className="feature-card"
            onMouseEnter={() => setHoveredId(feature.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="image-container">
              <img
                src={feature.image}
                alt={feature.title}
                className="feature-image"
              />
              <span className="category-badge">{feature.category}</span>
            </div>

            <h3>{feature.title}</h3>
            <p>{feature.description}</p>

            {hoveredId === feature.id && (
              <button className="card-btn">Initialize</button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
