import React from "react";

function CommentList({ comments }) {
  return (
    <ul className="list-group list-group-flush mt-2">
      {comments.map((c) => (
        <li key={c.id} className="list-group-item">
          {c.content}
        </li>
      ))}
    </ul>
  );
}

export default CommentList;
