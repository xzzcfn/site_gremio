const express = require('express')
const router = express.Router()

router.get('/', (req, res)=>{
    res.sendFile('main.html', {root: './public'})
})

router.get('/calendario', (req, res)=>{
    res.sendFile('calendario.html', {root: './public'})
})

router.get('/eventos', (req, res)=>{
    res.sendFile('eventos.html', {root: './public'})
})

router.get('/menu', (req, res)=>{
    res.sendFile('menu.html', {root: './public'})
})

module.exports = router