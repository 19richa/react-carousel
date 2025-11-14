import React, { useRef } from "react";
import TalentCard from "./TalentCard";

import floyd from "../assets/floyd.svg";
import brooklyn from "../assets/brooklyn.svg";
import wade from "../assets/wade.svg";

const TalentShowcase = () => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -320, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
  };

  const talentData = [
    { image: floyd, name: "Floyd Milas", role: "Graphics Designer" },
    { image: brooklyn, name: "Brooklyn Simmons", role: "UI/UX Designer" },
    { image: wade, name: "Wade Warren", role: "Software Developer" },
  ];

  return (
    <div className="container py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Top Talent portfolio Showcase</h2>

        <div className="d-flex gap-2">
          <button 
            className="btn btn-light shadow-sm rounded-circle"
            onClick={scrollLeft}
          >
            ←
          </button>

          <button 
            className="btn btn-primary shadow-sm rounded-circle"
            onClick={scrollRight}
          >
            →
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="d-flex overflow-auto"
        style={{ scrollBehavior: "smooth" }}
      >
        {talentData.map((item, index) => (
          <TalentCard
            key={index}
            image={item.image}
            name={item.name}
            role={item.role}
          />
        ))}
      </div>
    </div>
  );
};

export default TalentShowcase;
