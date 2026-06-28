import React, { useState } from "react";

function UserCard(props) {
  const { name, email, street, city } = props;
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked((prev) => !prev);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">{name}</h2>
      <p className="text-gray-600">
        <span className="font-medium">Email:</span> {email}
      </p>
      <p className="text-gray-600">
        <span className="font-medium">Address:</span> {street}, {city}
      </p>
      <p>
        <button 
        className="text-white p-2 rounded-md transition-colors"
        style={{ backgroundColor: clicked ? "#16a34a" : "#2563eb" }}
         onClick={handleClick}>
          
          {clicked ? " Tombol Sudah diklik" : "Silakan Klik"}
        </button>
      </p>
    </div>
  );
}
export default UserCard