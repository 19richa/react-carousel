import React from "react";

const TalentCard = ({ image, name, role }) => {
  return (
    <div 
      className="card shadow-sm border-0 rounded-4 overflow-hidden me-3 position-relative"
      style={{ minWidth: "300px", height: "380px" }}
    >
      <img
        src={image}
        alt={name}
        className="w-100"
        style={{ height: "250px", objectFit: "cover" }}
      />

      <div className="p-3">
        <h5 className="fw-bold mb-1">{name}</h5>
        <p className="text-muted">{role}</p>
      </div>

      <div
        className="position-absolute bottom-0 end-0 m-3 bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
        style={{ width: "40px", height: "40px", cursor: "pointer" }}
      >
        ▶
      </div>
    </div>
  );
};

export default TalentCard;
