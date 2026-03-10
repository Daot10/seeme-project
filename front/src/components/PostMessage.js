import axios from "axios";
import React, { useEffect, useState } from "react";

const PostMessage = () => {
  const [affichePost, setAffichePost] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Appel vers ton backend via le reverse proxy Nginx
    fetchPosts("/api/post")
      .then((res) => res.json())
      .then((data) => {
        console.log(data); // Vérifie dans la console navigateur
        setPosts(data); // Stocke les données dans le state
      })
      .catch((err) => console.error("Erreur API:", err));
  }, []);

  const fetchPosts = () => {
    axios
      .get(`${process.env.REACT_APP_API_URL}post/`, { withCredentials: false })
      .then((res) => {
        const sortedPosts = res.data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
        );
        setAffichePost(sortedPosts);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  };

  const handleDelete = (id) => {
    axios
      .delete(`${process.env.REACT_APP_API_URL}post/${id}`)
      .then(() => {
        // Supprime le post de la liste sans recharger
        setAffichePost((prev) => prev.filter((p) => p._id !== id));
      })
      .catch((error) => console.error(error));
  };

  return (
    <div className="postmessage">
      {loading ? (
        <p>Chargement des messages...</p>
      ) : (
        <ul>
          {affichePost.map((e) => (
            <li key={e._id}>
              <strong>{e.author}</strong>
              <div className="message-box">{e.message}</div>
              <small className="message-date">
                {new Date(e.createdAt).toLocaleString("fr-FR", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </small>
              <button
                className="delete-btn"
                onClick={() => handleDelete(e._id)}
              >
                Supprimer
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PostMessage;
