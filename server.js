const express = require('express')
const app = express()
const  path = require('path')
const  dotenv =  require('dotenv')
dotenv.config()
const Port = process.env.PORT || 4000
app.get('/logo', (req, res) => {
    res.send('Hello world welcome!')
})
app.get('/page2', (req, res) => {
    res.sendFile(path.join(__dirname, ("index.html")))
})
app.get('/test', (req,res) => {
    res.send('Yes you can do man welocme!')
})
app.get('/process', (req, res) => {
    name = req.query.txt1;
    tell = req.query.txt2
    if (!name && !tell)
        res.send('Please Enter Name or Tell')
    else
        res.send(`Hello Guest: ${name} This is Your Number ${tell}`)
})
app.listen(Port, () => {
    console.log(`Server is Running Port  ${Port}`)
})



