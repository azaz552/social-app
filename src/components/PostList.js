// src/components/PostList.js
import React, { useState } from "react";
import { useSocial } from "../context/SocialContext";

const PostList = () => {
  const { posts, addComment, likePost, dislikePost } = useSocial();
  const [commentText, setCommentText] = useState("");

  const handleComment = (postId) => {
    if (!commentText) return;
    addComment(postId, { user: "Utilisateur", text: commentText });
    setCommentText("");
  };

  return (
    <div>
      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "15px",
            backgroundColor: "#f5f5f5",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
            <img src={post.avatar} alt={post.user} style={{ borderRadius: "50%", marginRight: "10px" }} />
            <strong>{post.user}</strong>
          </div>
          <p>{post.content}</p>
          <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
            <button onClick={() => likePost(post.id)}>👍 {post.likes}</button>
            <button onClick={() => dislikePost(post.id)}>👎 {post.dislikes}</button>
          </div>
          <div>
            <input
              type="text"
              placeholder="Ajouter un commentaire"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button onClick={() => handleComment(post.id)}>Commenter</button>
          </div>
          <ul style={{ marginTop: "10px", paddingLeft: "20px" }}>
            {post.comments.map((c, i) => (
              <li key={i}><strong>{c.user}:</strong> {c.text}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default PostList;
