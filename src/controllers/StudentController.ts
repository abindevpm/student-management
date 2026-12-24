import StudentService from "../services/StudentService";
import type { Students } from "../models/StudentModel";

class StudentController {

    constructor(private studentServices:StudentService){}


     async signup(student:Students):Promise<void>{
        await this.studentServices.signup(student)
     }





    addStudent(student:Students):void{
        this.studentServices.addStudent(student)
    }

    getAllStudents():Students[]{
        return this.studentServices.getAllStudents();
    }

    getStudentById(id:number):Students | undefined {
        return this.studentServices.getStudentById(id)
    }

    updateStudent(id:number,updatedStudent:Students):boolean{
        return this.studentServices.updateStudent(id,updatedStudent)
    }


    deleteStudent(id:number):boolean {
        return this.studentServices.deleteStudent(id)
    }





}

 export default StudentController;