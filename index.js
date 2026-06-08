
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
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});