import { useEffect, useState } from "react";

function Feed() {
  const [posts, setPosts] = useState([]);

  const loadFeed = async () => {
    const res = await fetch("http://localhost:5000/post/feed", {
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    });
    const data = await res.json();
    setPosts(data);
  };

  useEffect(() => {
    loadFeed();
  }, []);

  const likePost = async (id) => {
    await fetch(`http://localhost:5000/post/like/${id}`, {
      method: "POST",
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    });
    loadFeed();
  };

  const commentPost = async (id, text) => {
    if (!text) return;

    await fetch(`http://localhost:5000/post/comment/${id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("token"),
      },
      body: JSON.stringify({ text }),
    });

    loadFeed();
  };

  

  return (
    <div>
      {posts.map((post) => (
        <div key={post.id} className="card">
          <img src={post.image_url} alt="post" />

          <div className="card-content">
            <p>{post.caption}</p>

            <div
              onClick={() => likePost(post.id)}
              style={{ cursor: "pointer", marginBottom: "6px" }}
            >
              ❤️ Like
            </div>

           

            <input
              placeholder="Add a comment..."
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  commentPost(post.id, e.target.value);
                  e.target.value = "";
                }
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default Feed;
