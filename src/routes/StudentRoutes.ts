import { Router } from "express";
import StudentService from "../services/StudentService";
import StudentController from "../controllers/StudentController";

 const router = Router();

 const studentService = new StudentService()
 const studentController = new StudentController(studentService)


 router.get("/students/signup",(req,res)=>{
    res.render("signup")
 })


 router.post("/students/signup",async(req,res)=>{

    try {

        const student = {
            id:Date.now(),
            name:req.body.name,
            age:Number(req.body.age),
            email:req.body.email,
            place:req.body.place,
            passwordHash:req.body.password
        }

        await studentController.signup(student)
        res.send("Signup Successfully")


        
    } catch (error) {
        res.status(500).send("Signup failed")
        
    }

      


 })














 router.post("/students",(req,res)=>{
    studentController.addStudent(req.body);
    res.status(200).json({message:"Student added Successfully"})
 })






 export default router