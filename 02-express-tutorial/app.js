const express = require('express')
const { products } = require('./data')

const app = express();

app.get('/', (req, res) => {
    res.send('<h1>Go to products: <a href="api/products">products</a></h1>')
})

app.get('/api/products', (req, res) => {
    res.json(products)
})

app.get('/api/products/:id', (req, res) => {
    const product = products.find((item) => {
        return item.id === Number(req.params.id)
    })

    if (product) {
        return res.json(product)
    } else {
        return res.status(404).send('product not exist')
    }
})

app.listen(5001, () => {
    console.log('listen port 5001')
})