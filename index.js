
/*
 npm: Node Package Manager, It is the default package manager
 It as having two main roles: 
 1)A Library of Code 
 2)The Command Line Tool
*/

const express = require('express')
// import express from "express"
const app = express()
const port = 4000
const githubDATA = {
  "login": "harshgohil",
  "id": 26267484,
  "node_id": "MDQ6VXNlcjI2MjY3NDg0",
  "avatar_url": "https://avatars.githubusercontent.com/u/26267484?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/harshgohil",
  "html_url": "https://github.com/harshgohil",
  "followers_url": "https://api.github.com/users/harshgohil/followers",
  "following_url": "https://api.github.com/users/harshgohil/following{/other_user}",
  "gists_url": "https://api.github.com/users/harshgohil/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/harshgohil/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/harshgohil/subscriptions",
  "organizations_url": "https://api.github.com/users/harshgohil/orgs",
  "repos_url": "https://api.github.com/users/harshgohil/repos",
  "events_url": "https://api.github.com/users/harshgohil/events{/privacy}",
  "received_events_url": "https://api.github.com/users/harshgohil/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 3,
  "public_gists": 0,
  "followers": 1,
  "following": 1,
  "created_at": "2017-03-08T04:38:01Z",
  "updated_at": "2026-05-09T04:49:53Z"
}
// req -> request
// res -> response
app.get('/', (req, res) => {// ab ye ek func. hi toh hai, backend mai hm func. hi likhne wale hai. 
  res.send('Hello World with backend!')
})
// '/' ka mtlb us pr request listen krna 
// res. send means send a message when lisen 
app.get('/instagram',(req, res)=>{
    res.send('respose send to the instagram')
})

app.get('/login', (req,res)=>{
  res.send("<h3> we can't see directly this login, we have to process again means we have run script command agian </h3>")
})

app.get('/github', (req,res)=>{
  res.json(githubDATA);
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});