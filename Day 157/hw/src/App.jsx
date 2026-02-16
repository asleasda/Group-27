import React, { useState, useEffect } from "react";

function App() {

  const [post, setPost] = useState(null);

  
  const [users, setUsers] = useState([]);


  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);   

     
        const postResponse = await fetch(
          "https://jsonplaceholder.typicode.com/posts/1"
        );
        if (!postResponse.ok) throw new Error("Failed to fetch post");
        const postData = await postResponse.json();
        setPost(postData);

     
        const usersResponse = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        if (!usersResponse.ok) throw new Error("Failed to fetch users");
        const usersData = await usersResponse.json();
        setUsers(usersData);

      } catch (err) {
        setError(err.message); 
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

 
  if (loading) return <p>Loading...</p>;


  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      {}
      {post && (
        <div>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </div>
      )}

      <hr />

      {}
      <h3>Users:</h3>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
