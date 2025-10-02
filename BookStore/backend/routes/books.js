const express = require("express")
const router = express.Router()
const Book = require("../models/BookSchema")
const multer  = require('multer')


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './images')
  },
  filename: function (req, file, cb) {
    const filename = Date.now() + '-' + file.fieldname
    cb(null, filename )
  }
})

const upload = multer({ storage: storage })


router.post("/createBook", upload.single('coverImage'),async (req,res) => {
    
    try{

         const {title, author, description, price, stock, isFeautred, category, isOnSale, discountPercent} = req.body

    if (!title || !author || !description || !price || !stock){
       return res.status(400).json({message:"All  fields are required"})
    }

    const newBook = new Book({
        title,
        author,
        description,
        price,
        stock,
        isFeautred,
        isOnSale,
        discountPercent,
        category,
        coverImage: req.file?.filename
    })

    await newBook.save()
      return res.status(201).json({message:"Book created successfully"});

    } catch(error){
         res.status(500).json({error : error.message})
    }

})

router.get("/getBooks", async (req,res)=> {
  try{
      const books = await Book.find().populate("category","name")
      return res.json(books)
  }catch (error){
    res.status(500).json({error: error.message})
  }
})

router.get("/:id", async (req,res)=> {

  try {
    const book = await Book.findById(req.params.id).populate("category","name")

     if(!book){
      return res.status(404).json({message:"Book is Not Found"})
     }
     return res.json(book)

  }catch(error) {
    res.status(500).json({error: error.message})
  }
})


router.put("/updateBook/:id", async (req,res)=> {

    try {
    const book = await Book.findByIdAndUpdate(req.params.id,
      req.body, {new: true}
    ).populate("category","name")

     if(!book){
      return res.status(404).json({message:"Book is Not Found"})
     }
    res.json({ message :"Book is updated successfully"})

  }catch(error) {
    res.status(500).json({error: error.message})
  }
  
})


router.delete("/deleteBook/:id", async (req,res)=> {

  try{
    const book = await Book.findByIdAndDelete(req.params.id)
  
    if(!book){
      return res.status(404).json({message:"Book is Not Found"})
     }
     res.json({ message :"Book is deleted successfully"})

  }catch(error) {
     res.status(500).json({error: error.message})

  }

})


module.exports = router;