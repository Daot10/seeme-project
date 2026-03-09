import React, { useState } from "react";
import axios from "axios";

const AddMessage = ({ onMessageAdded }) => {
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!author.trim() || !message.trim()) return;

    axios
      .post(`${process.env.REACT_APP_API_URL}post/`, { author, message })
      .then(() => {
        onMessageAdded(); // 👉 déclenche le refresh dans PostMessage
        // Réinitialise les champs
        setAuthor("");
        setMessage("");
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="add-message">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Auteur"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <textarea
          placeholder="Votre message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit">Publier</button>
      </form>
    </div>
  );
};

export default AddMessage;
