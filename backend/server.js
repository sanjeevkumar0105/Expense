const express = require('express')
const mongoose = require('mongoose')
const cors=require('cors')
const app = express()
const PORT = 8000

// Middleware for parsing JSON
app.use(express.json())
app.use (cors())

// MongoDB connection
mongoose.connect('mongodb+srv://sanju:Sanju123@cluster0.xjkfmxr.mongodb.net/onlinemusicplayer?retryWrites=true&w=majority')
  .then(() => console.log('MongoDB is connected'))
  .catch(() => console.log('MongoDB is not connected'))

// Schema (update to match fields you want to store)
const todoschema = new mongoose.Schema({
  name: { type: String },
  email: { type: String },
  password: { type: String },
  Cpassword: { type: String }
})

const todomodel = mongoose.model('item', todoschema)

// GET all items
app.get('/item', async (req, res) => {
  try {
    const todogetitem = await todomodel.find()
    res.json(todogetitem)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// POST new item
app.post('/item', async (req, res) => {
  try {
    const { name, email, password, Cpassword } = req.body
    const postitem = new todomodel({ name, email, password, Cpassword })
    const finalitem = await postitem.save()
    res.status(201).json(finalitem)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// UPDATE item
app.put('/item/:id', async (req, res) => {
  try {
    const { name, email, password, Cpassword } = req.body
    const id = req.params.id
    const updateitem = await todomodel.findByIdAndUpdate(
      id,
      { name, email, password, Cpassword },
      { new: true } // ✅ fix
    )
    res.status(200).json(updateitem)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// DELETE item
app.delete('/item/:id', async (req, res) => {
  try {
    const id = req.params.id
    const deleteitem = await todomodel.findByIdAndDelete(id)
    res.json(deleteitem)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

app.listen(PORT, () => console.log(`The server is running on port ${PORT}`))
