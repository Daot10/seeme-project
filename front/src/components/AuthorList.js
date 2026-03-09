import React, { useEffect, useState } from "react";
import axios from "axios";

const AuthorList = () => {
  const [authors, setAuthors] = useState([]);
  const [selectedAuthor, setSelectedAuthor] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_API_URL}post/`)
      .then((res) => {
        const uniqueAuthors = [...new Set(res.data.map((p) => p.author))];
        const sortedAuthors = uniqueAuthors.sort((a, b) =>
          a.localeCompare(b, "fr", { sensitivity: "base" }),
        );
        setAuthors(sortedAuthors);
        setMessages(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  // Filtrer et trier les messages selon l’auteur sélectionné
  const filteredMessages = selectedAuthor
    ? messages
        .filter((m) => m.author === selectedAuthor)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    : [];

  return (
    <div className="author-list">
      <h3>Liste des auteurs</h3>
      <select
        value={selectedAuthor}
        onChange={(e) => setSelectedAuthor(e.target.value)}
      >
        <option value="">-- Sélectionnez un auteur --</option>
        {authors.map((author) => (
          <option key={author} value={author}>
            {author}
          </option>
        ))}
      </select>

      {selectedAuthor && (
        <div className="author-messages">
          <h4>Messages de {selectedAuthor}</h4>
          <ul>
            {filteredMessages.map((msg) => (
              <li key={msg._id}>
                <div className="message-box">{msg.message}</div>
                <small>
                  {new Date(msg.createdAt).toLocaleString("fr-FR", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </small>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AuthorList;
