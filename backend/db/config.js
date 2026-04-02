const mongoose = require('mongoose')

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://naushad:naushad123@cluster0.jfe5v74.mongodb.net/restaurent"
    )
    console.log("MongoDB Atlas Connected ✅")
  } catch (error) {
    console.log("DB Error:", error)
  }
}

module.exports = connectDB