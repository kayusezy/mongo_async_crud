const express = require('express')
const path = require('path')
const route = express.Router()

route.get(/^\/$|\/index(.html)?/, (req, res) => {
    // methode 1
    // res.sendFile('./view/index.html', {root: __dirname})
    res.sendFile(path.join(__dirname, '..' , 'view', 'subdir',  'index.html'))
})

route.get(/test(.html)?/, (req, res) => {
    // methode 1
    // res.sendFile('./view/index.html', {root: __dirname})
    res.sendFile(path.join(__dirname, '..' , 'view', 'subdir',  'test.html'))
})

module.exports = route