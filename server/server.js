const express = require("express")
const app = express()
const dotenv = require("dotenv")
dotenv.config()

const connection = require("./config/db.js")
connection()
const routes = require("./routes/authRoutes.js")
const submissionRoutes = require("./routes/submissionRoutes.js")
const reviewRoutes = require("./routes/reviewRoutes.js");
app.use(express.json())
app.use(routes)
app.use("/reviews", reviewRoutes);
app.use("/submissions", submissionRoutes)

const cors = require("cors");
app.use(cors());

app.listen(5000,()=>{
    console.log("server is working")
})