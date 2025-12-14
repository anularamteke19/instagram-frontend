import Signup from "./Signup";
import Login from "./Login";
import CreatePost from "./CreatePost";
import Feed from "./Feed";
import Users from "./Users";

function App() {
  const token = localStorage.getItem("token");

  return (
    <div>

      <div className="header">
        <h2>Instagram</h2>
        {token && (
          <button
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem("token");
              window.location.reload();
            }}
          >
            Logout
          </button>
        )}
      </div>

     
      <div className="container">
        {!token ? (
          <>
            <Signup />
            <Login />
          </>
        ) : (
          <>
            <CreatePost />
            <Feed />
            <Users />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
