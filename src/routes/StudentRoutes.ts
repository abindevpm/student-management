import { Students } from './../models/StudentModel';
import { Router } from "express";
import StudentService from "../services/StudentService";
import StudentController from "../controllers/StudentController";

const router = Router();

const studentService = new StudentService();
const studentController = new StudentController(studentService);


router.get("/students/signup", (req, res) => {
    res.render("signup");
});



router.post("/students/signup", async (req, res) => {
    try {
        const student = {
            id: Date.now(),
            name: req.body.name,
            age: Number(req.body.age),
            email: req.body.email,
            place: req.body.place,
            passwordHash: req.body.password
        };

        await studentController.signup(student);

        res.redirect("/students/login");

    } catch (error) {
        console.log(error);
        res.status(500).send("Signup failed");
    }
});


// Login



router.get("/students/login",(req,res)=>{
    res.render("login")
})

router.post("/students/login",async(req,res)=>{
    try {

        const {email,password} = req.body

        const student = await studentController.login(email,password)


         if (!student) {

            return res.render("login", {
                error: "Incorrect email or password"
            });

        }


         req.session.studentId = student.id

         res.redirect("/home")

        
        
    } catch (error) {

console.log(error)
res.status(500).send("Login failed")

        
    }
})


// home



router.get("/home", async (req, res) => {
    try {
        if (!req.session.studentId) {
            return res.redirect("/students/login");
        }

        const student = await studentController.getStudentById(
            req.session.studentId
        );

        if (!student) {
            return res.redirect("/students/login");
        }

        res.render("home", { student });

    } catch (error) {
        console.log(error);
        res.status(500).send("Unable to load dashboard");
    }
});



router.get("/logout", (req, res) => {

    req.session.destroy((error) => {

        if (error) {
            console.log(error);
            return res.status(500).send("Logout failed");
        }

        res.redirect("/students/login");

    });

});













export default router;