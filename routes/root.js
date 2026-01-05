const express = require('express')
const path = require('path')
const route = express.Router()

route.get(/^\/$|\/index(.html)?/, (req, res) => {
    // methode 1
    // res.sendFile('./view/index.html', {root: __dirname})
    res.sendFile(path.join(__dirname, '..', 'view', 'index.html'))
})
route.get(/new-page(.html)?/, (req, res) => {
    
    res.sendFile(path.join(__dirname, '..', 'view', 'new-page.html'))
})

route.get(/old-page(.html)?/, (req, res) => {
    
    res.redirect(301, 'new-page.html')
})


module.exports = route