const url = "https://jsonplaceholder.typicode.com/posts";

fetch(url)
    .then(response=>{
        if (!response.ok){
            throw new Error("not ok")
        }
        return responses.json();
    })
    .then(data => {
        data.slice(0,2).forEach(post =>{
              console.log(`ID: ${post.id}`);
      console.log(`Title: ${post.title}`);
        })
    })