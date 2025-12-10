// src/components/PostForm.js
import React, { useState } from "react";
import { useSocial } from "../context/SocialContext";

const PostForm = () => {
  const { addPost } = useSocial();
  const [user, setUser] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user || !content) return;
    addPost({ user, avatar: `https://i.pravatar.cc/50?u=${user}`, content });
    setUser("");
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Votre nom"
        value={user}
        onChange={(e) => setUser(e.target.value)}
      />
      <textarea
        placeholder="Quoi de neuf ?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>
      <button type="submit">Publier</button>
    </form>
  );
};

export default PostForm;
