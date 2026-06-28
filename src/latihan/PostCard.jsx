import React, { useState } from "react";

function PostCard({ id, userId, title, body }) {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => setClicked((p) => !p);

  return (
    <div className={`post-card ${clicked ? "post-card--active" : ""}`}>
      <div className="post-card__content">
        <h3 className="post-card__title">{title}</h3>
        <p className="post-card__body">{body}</p>
      </div>
      <div className="post-card__footer">
        <button
          className={`post-card__btn ${clicked ? "post-card__btn--clicked" : ""}`}
          onClick={handleClick}
        >
          {clicked ? "Tombol sudah diklik" : "Silakan Klik"}
        </button>
      </div>
    </div>
  );
}

export default PostCard;
