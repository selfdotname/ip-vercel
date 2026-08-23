const express = require('express')
const app = express()

app.set('view engine', 'ejs')
app.get('/', (req, res) => {
    return res.render('index', { ip: req.ip })
})

app.listen(8081, () => console.log('live!'))