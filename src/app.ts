import "reflect-metadata"
import express from "express"
import dotenv from "dotenv"

import { Request, Response } from "express"
import { datasource } from "./config/data-source.js"
import { userRouter } from "./routes/user.route.js"

dotenv.config()


const app = express();
const port = process.env.PORT || 3000

app.use(express.json())
app.use("/",userRouter)

datasource.initialize()
.then(() => {
    console.log("Datasource has been initialized!"),
        app.listen(port, () => {
            console.log(`Server is running at http://localhost:${port}`);

        });
}).catch((err) => {
    console.log("Database connection failed : ", err)
});



app.get("/",(req,res)=>{
    res.send("Hello World")
})

// app.listen(port, () => {
//     console.log(`Server is running on port ${port}`)
// })
