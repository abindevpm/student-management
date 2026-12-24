import express from "express";
import path from "path"
import session from "express-session";

import studentRoutes from "./routes/StudentRoutes";

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}))


app.use(session({
    secret: "student-management-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60
    }
}));




app.use(studentRoutes);


app.set("view engine","ejs");
app.set("views",path.join(process.cwd(),"src/views"))




app.get("/", (req, res) => {
    res.render("students");
});

export default app;