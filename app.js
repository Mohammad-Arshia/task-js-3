// DOM Elements
const postsContainer = document.querySelector("#posts");
// Posts API URL
const url = "https://dummyjson.com/posts";
//Array for the fetched posts
let posts = [];
// Fetch posts from API
async function getPosts(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }
    const data = await response.json();
    posts = data.posts;
    displayPosts();
    console.log("successful");
  } catch (error) {
    console.log(error.message);
  } finally {
    console.log("Finished");
  }
}
// Display posts on the page
function displayPosts() {
  posts.forEach((post) => {
    const card = document.createElement("div");
    const title = document.createElement("h3");
    const body = document.createElement("p");
    const tags = document.createElement("div");
    const reactions = document.createElement("div");
    const likes = document.createElement("div");
    const dislikes = document.createElement("div");
    const views = document.createElement("div");
    const likesIcon = document.createElement("img");
    const dislikesIcon = document.createElement("img");
    const viewsIcon = document.createElement("img");
    const likesCount = document.createElement("span");
    const dislikesCount = document.createElement("span");
    const viewsCount = document.createElement("span");
    postsContainer.className = "posts-grid";
    card.className = "post-card";
    title.className = "post-title";
    body.className = "post-body";
    tags.className = "post-tags";
    reactions.className = "post-reactions";
    likes.className = "post-likes";
    dislikes.className = "post-dislikes";
    views.className = "post-views";
    likesIcon.src = "assets/icons/like.svg";
    dislikesIcon.src = "assets/icons/dislike.svg";
    viewsIcon.src = "assets/icons/views.svg";
    likesIcon.className = "post-icon";
    dislikesIcon.className = "post-icon";
    viewsIcon.className = "post-icon";
    likesCount.textContent = post.reactions.likes;
    dislikesCount.textContent = post.reactions.dislikes;
    viewsCount.textContent = post.views;
    title.textContent = post.title;
    body.textContent = post.body;
    post.tags.forEach((tag) => {
      const tagEl = document.createElement("span");
      tagEl.className = "post-tag";
      tagEl.textContent = `#${tag}`;
      tags.appendChild(tagEl);
    });
    likes.appendChild(likesIcon);
    likes.appendChild(likesCount);
    dislikes.appendChild(dislikesIcon);
    dislikes.appendChild(dislikesCount);
    views.appendChild(viewsIcon);
    views.appendChild(viewsCount);
    reactions.appendChild(likes);
    reactions.appendChild(dislikes);
    reactions.appendChild(views);
    card.appendChild(title);
    card.appendChild(body);
    card.appendChild(tags);
    card.appendChild(reactions);
    postsContainer.appendChild(card);
  });
}
getPosts(url);
