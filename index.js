 require('dotenv').config()
 const express = require('express')
const app = express()
const port = 5173

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
    res.send('Shivamdotcom')
})

app.get('/login',(req,res)=>{
    res.send('<h1> Please login at Shivam kare code </h1>')
})

app.get('/youtube',(req,res)=>{
    res.send("Please Login to Shivam kare code")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
