import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/user/all", {
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const followUser = async (id) => {
    await fetch(`http://localhost:5000/user/follow/${id}`, {
      method: "POST",
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    });
    alert("User followed");
  };

  const unfollowUser = async (id) => {
    await fetch(`http://localhost:5000/user/unfollow/${id}`, {
      method: "POST",
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    });
    alert("User unfollowed");
  };

  return (
  <div>
    <h2>People</h2>

    {users.map((u) => (
      <div className="card" key={u.id}>
        <p>{u.username}</p>

        {u.isFollowing ? (
          <button
            style={{ background: "#ed4956" }}
            onClick={() => unfollowUser(u.id)}
          >
            Unfollow
          </button>
        ) : (
          <button onClick={() => followUser(u.id)}>Follow</button>
        )}
      </div>
    ))}
  </div>
);


}

export default Users;
