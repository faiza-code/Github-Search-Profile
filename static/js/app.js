// const input = document.querySelector(".input");
// const btn = document. querySelector(".searchbtn");
// const user = document. querySelector (".githubUsre");
// const login = document. querySelector (".gitUserName");
// const date = document. querySelector (".githubJoinedDate");
// const bio = document. querySelector (".githubBio");
// const repos = document. querySelector (".repoTitle");
// const followers = document. querySelector (".followersNumber");
// const following = document. querySelector (".followingNumber");
// const location = document. querySelector (".locationText");
// const website = document. querySelector (".websiteText");
// const twitter = document. querySelector (".twitterText");
// const company= document. querySelector (".companyText");

// let img = docuaent.createElement ("img");
// let block = docusent. querySelector (".mainImg"); 


// btn.addEventListener("click", function () {
// const url = 'https://api.github.com/users/${input.value}';
// async function geturl() {
// const response = await fetch(url);
// const data = await response. json();
// const dataDate = data.created_at.slice(0, data.created_at.length - 10);

// img.src = data.avatar_url;
// block.appendChild(img);
// block.style.border = "none";

// user.innerHTNL = data.name;
// login.innerHTML = "@${data.login}";
// date.innerHTML = "Joined ${dataDate}";
// bio.innerHTML = data.bio;

// repos.innerHTML = data.public_repos;
// followers.innerHTML = data.followers;
// following.innerHTML = data.following;

// location.innerHTML = data.location === " " || data.location === null 
// ? "Not Available" : data.location;

// website.innerHTML = data.blog === " " || data.blog === null
// ? "Not Available" : data.blog;

// twitter.innerHTML = data.twitter_username === " " || data.twitter_username === null
// ? "Not Available" : data.twitter_username;

// company.innerHTML = data.company === " " || data.company === null
// ? "Not Available" : data.company;
// }
// geturl();
// input.value = "";
// });

const input = document.querySelector("#searchInput");  
const btn = document.querySelector(".searchbtn");
const user = document.querySelector(".githubUsre");
const login = document.querySelector(".gitUserName a");  
const date = document.querySelector(".githubJoinedDate");
const bio = document.querySelector(".githubBio");
const repos = document.querySelector(".repoNumber"); 
const followers = document.querySelector(".followersNumber");
const following = document.querySelector(".followingNumber");
const userLocation = document.querySelector(".locationText");  
const website = document.querySelector(".websiteText");
const twitter = document.querySelector(".twitterText");
const company = document.querySelector(".companyText");

let img = document.createElement("img"); 
let block = document.querySelector(".mainImg");

btn.addEventListener("click", async function () {  
    const username = input.value.trim();
    if (!username) return;
    
    const url = `https://api.github.com/users/${username}`;  
    
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('User not found');
        const data = await response.json();
        const dataDate = new Date(data.created_at).toLocaleDateString('en-US', { 
            year: 'numeric', month: 'short', day: 'numeric' 
        });  

        
        block.innerHTML = '';
        img.src = data.avatar_url;
        img.alt = data.login;
        block.appendChild(img);

        user.innerHTML = data.name || 'No name';
        login.textContent = `@${data.login}`;
        login.href = data.html_url;
        date.innerHTML = `Joined ${dataDate}`;
        bio.innerHTML = data.bio || 'No bio';

        repos.textContent = data.public_repos;
        followers.textContent = data.followers;
        following.textContent = data.following;

        userLocation.innerHTML = (data.location || null) ? data.location : 'Not Available';
        website.innerHTML = (data.blog || null) ? `<a href="${data.blog}" target="_blank">${data.blog}</a>` : 'Not Available';
        twitter.innerHTML = (data.twitter_username || null) ? `<a href="https://twitter.com/${data.twitter_username}" target="_blank">@${data.twitter_username}</a>` : 'Not Available';
        company.innerHTML = (data.company || null) ? data.company : 'Not Available';
        
    } catch (error) {
        console.error('Error:', error);
        user.innerHTML = 'User not found';
    }
    input.value = "";
});

