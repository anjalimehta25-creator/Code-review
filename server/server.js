const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://code-review-gilt-alpha.vercel.app"
    ]
}));

app.use(express.json());

const connection = require("./config/db.js");

const routes = require("./routes/authRoutes.js");
const submissionRoutes = require("./routes/submissionRoutes.js");
const reviewRoutes = require("./routes/reviewRoutes.js");

app.use(routes);
app.use("/reviews", reviewRoutes);
app.use("/submissions", submissionRoutes);

const PORT = process.env.PORT || 5000;
const startServer = async () => {
    await connection();

    app.listen(PORT, () => {
        console.log(`Server is working on port ${PORT}`);
    });
};

startServer();