import React, { useState } from "react";
import CommentForm from "./CommentForm";
import CommentList from "./CommentList";

function PostList({ posts, refreshPosts }) {
  const [expandedComments, setExpandedComments] = useState({});

  const toggleComments = (postId) => {
    setExpandedComments(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  return (
    <div>
      {posts.map((post) => {
        const comments = Array.isArray(post.comments) ? post.comments : [];
        const isExpanded = expandedComments[post.id];
        const commentsToShow = isExpanded ? comments : comments.slice(0, 2);

        return (
          <div className="card p-3 mb-3 shadow-sm" key={post.id}>
            <div className="row">
              <div className="col-md-4">
                {post.image_url ? (
                  <img
                    src={`http://localhost:8000${post.image_url}`}
                    alt="post"
                    className="img-fluid rounded"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                ) : (
                  <div className="bg-light text-center p-5 rounded">No Image</div>
                )}
              </div>

              <div className="col-md-8">
                <h4>{post.title}</h4>
                <p>{post.content}</p>

                <CommentList comments={commentsToShow} />

                {comments.length > 2 && (
                  <button
                    className="btn btn-link p-0 mt-1"
                    onClick={() => toggleComments(post.id)}
                  >
                    {isExpanded ? "Hide comments" : "Show all comments"}
                  </button>
                )}

                <CommentForm postId={post.id} refreshPosts={refreshPosts} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default PostList;
