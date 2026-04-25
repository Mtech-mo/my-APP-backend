const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const morgan = require('morgan')
const connectDB = require('./src/config/db')

dotenv.config()

connectDB()

const app = express()

app.use(cors({ origin: '*' }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan('dev'))

// Test route
app.get('/', (req, res) => {
  res.json({ message: '✅ BuildRight Engineering API is Running!' })
})

// Routes
app.use('/api/contact', require('./src/routes/contactRoutes'))

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
})