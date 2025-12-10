// src/context/SocialContext.js
import React, { createContext, useContext, useState } from "react";

const SocialContext = createContext();

export function SocialProvider({ children }) {
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: "Alice",
      avatar: "https://i.pravatar.cc/50?img=1",
      content: "Salut tout le monde !",
      likes: 0,
      dislikes: 0,
      comments: [{ user: "Bob", text: "Hello Alice !" }],
    },
    {
      id: 2,
      user: "Bob",
      avatar: "https://i.pravatar.cc/50?img=2",
      content: "J’adore React !",
      likes: 2,
      dislikes: 0,
      comments: [],
    },
  ]);

  const addPost = (post) => {
    setPosts([{ ...post, id: Date.now(), likes: 0, dislikes: 0, comments: [] }, ...posts]);
  };

  const addComment = (postId, comment) => {
    setPosts(
      posts.map((p) =>
        p.id === postId ? { ...p, comments: [...p.comments, comment] } : p
      )
    );
  };

  const likePost = (postId) => {
    setPosts(posts.map((p) => (p.id === postId ? { ...p, likes: p.likes + 1 } : p)));
  };

  const dislikePost = (postId) => {
    setPosts(posts.map((p) => (p.id === postId ? { ...p, dislikes: p.dislikes + 1 } : p)));
  };

  return (
    <SocialContext.Provider value={{ posts, addPost, addComment, likePost, dislikePost }}>
      {children}
    </SocialContext.Provider>
  );
}

export function useSocial() {
  return useContext(SocialContext);
}
