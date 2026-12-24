import express from "express";
import path from "path"

import studentRoutes from "./routes/StudentRoutes";

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.use(studentRoutes);


app.set("view engine","ejs");
app.set("views",path.join(process.cwd(),"src/views"))




app.get("/", (req, res) => {
    res.render("students");
});

export default app;