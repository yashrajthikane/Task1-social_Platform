import React, { useState } from "react";

const API_URL = "http://localhost:8000";

function PostForm({ refreshPosts }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (image) formData.append("image", image);

    try {
      const res = await fetch(`${API_URL}/posts/`, {
        method: "POST",
        body: formData,
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.detail || "Failed to create post");
      }

      setTitle("");
      setContent("");
      setImage(null);
      refreshPosts();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="card p-3 mb-4 shadow-sm">
      <h4>Create Post</h4>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          className="form-control mb-2"
          placeholder="Enter content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <input
          type="file"
          className="form-control mb-2"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button className="btn btn-primary w-100">Post</button>
      </form>
    </div>
  );
}

export default PostForm;
