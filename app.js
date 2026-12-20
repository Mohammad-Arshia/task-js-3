const url = "https://dummyjson.com/posts";
const postsContainer = document.querySelector("#posts");
async function getPosts(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch posts!");
  }
  return response.json();
}
function displayPosts() {
  const containerEl = document.createElement("section");
  data.forEach((post) => {
    const el = document.createElement("div");
    const elName = document.createElement("p");
    elName.textContent = post.title;
    el.appendChild(elName);
    containerEl.appendChild(el);
  });
  postsContainer.appendChild(containerEl);
}
let data = [];
getPosts(url)
  .then((val) => {
    data = val.posts;
    displayPosts();
  })
  .catch((error) => {
    console.log(error.message);
  })
  .finally(() => {
    console.log("Finished!");
  });
