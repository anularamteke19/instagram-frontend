import { useState } from "react";

function CreatePost() {
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");

  const createPost = async () => {
    if (!imageUrl || !caption) {
      alert("Enter image URL and caption");
      return;
    }

    const res = await fetch("http://localhost:5000/post/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("token"),
      },
      body: JSON.stringify({ imageUrl, caption }),
    });

    const data = await res.json();
    alert(data.message);
    setImageUrl("");
    setCaption("");
  };

  return (
    <div className="card">
      <h3>Create Post</h3>

      <input
        placeholder="Image URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
      />

      <input
        placeholder="Caption"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
      />

      <button type="button" onClick={createPost}>
        Post
      </button>
    </div>
  );
}

export default CreatePost;
