require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000


app.get('/', (req, res) => {
    res.send('Hello World!')
})
app.get('/twiteer', (req, res) => {
    res.send('Harshit Garg!')
})      
app.get('/login', (req, res) => {
    res.send('<h1> I am Harshit Garg And You </h1>')
})      
app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})
