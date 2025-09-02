const express = require('express')
const app = express()

const logger = ({url, method}, res, next) => {
    const time = new Date().getFullYear()

    console.log(url, 'url')
    console.log(method, 'method')
    console.log(time, 'time')

    next()
}

app.use(logger)

app.get('/', (req, res) => {
    res.send('Home page')
})

app.get('/about', (req, res) => {
    res.send('About page')
})

app.listen(5001, () => {
    console.log('listen port 5001')
})