fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(response => response.json())
  .then(data => console.log("Post 1:", data))
  .catch(error => console.error("Error:", error));
fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => response.json())
  .then(users => {
    const names = users.map(user => user.name);
    console.log("User names:", names);
  })
  .catch(error => console.error("Error:", error));
fetch("https://jsonplaceholder.typicode.com/users/5")
  .then(response => response.json())
  .then(user => console.log("User 5 email:", user.email))
  .catch(error => console.error("Error:", error));
