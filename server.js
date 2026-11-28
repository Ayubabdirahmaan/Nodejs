const express = require('express')
const app =  express()

app.get('/logo', (req,res) => {
    res.send('Hello world welcome!')
})

app.listen(4000,()=> {
    console.log('Server is Running Port 400')
})



