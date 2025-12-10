// src/App.js
import React from "react";
import { SocialProvider } from "./context/SocialContext";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";
import "./App.css";

function App() {
  return (
    <SocialProvider>
      <div style={{ maxWidth: "700px", margin: "50px auto", padding: "20px" }}>
        <h1 style={{ textAlign: "center", color: "#1976d2" }}>Mini Réseau Social</h1>
        <PostForm />
        <PostList />
      </div>
    </SocialProvider>
  );
}

export default App;
