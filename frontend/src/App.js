import React, { useEffect, useState } from "react";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

const API_URL = "http://localhost:8000";

function App() {
  const [posts, setPosts] = useState([]);

  // Fetch all posts
  const fetchPosts = async () => {
    try {
      const res = await fetch(`${API_URL}/posts/`);
      const data = await res.json();
      // Sort posts so newest appears first
      setPosts(data.reverse());
    } catch (err) {
      console.error("Failed to fetch posts:", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Social Media App</h1>

      {/* Form to create new posts */}
      <PostForm refreshPosts={fetchPosts} />

      {/* List of posts with comments */}
      <PostList posts={posts} refreshPosts={fetchPosts} />
    </div>
  );
}

export default App;
