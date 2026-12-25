require("dotenv").config()
const app=require("./src/app");
const connectToDB=require("./src/config/database")
connectToDB()
const PORT=process.env.PORT||3000                 // ADDED
app.listen(PORT,()=>{                             // CHANGED
  console.log(`Server is running on port ${PORT}`)
})