require('dotenv').config()
const app = require('./App')
const connectDB = require('./config/db')

const PORT = process.env.PORT

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
})