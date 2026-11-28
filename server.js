const express = require('express')
const app =  express()
const path = require('path')

app.get('/logo', (req,res) => {
    res.send('Hello world welcome!')
})
app.get('/page2', (req,res) => {
    res.sendFile(path.join(__dirname,("index.html")))
})
app.get('/process', (req,res) => {
    name= req.query.txt1;
    tell= req.query.txt2
    if(name === "" && tell === "") 
        res.send('Please Enter Name or Tell')
    else
        res.send(`Hello Guest: ${name} This is Your Number ${tell}`)
})

app.listen(4000,()=> {
    console.log('Server is Running Port 400')
})



