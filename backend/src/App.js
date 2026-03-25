const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())

//test for server connection
app.get('/', (req, res) => {
  res.json({ message: 'Z Energy API is running' })
})

module.exports = app