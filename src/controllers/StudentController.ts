import StudentService from "../services/StudentService";
import type { Students } from "../models/StudentModel";

class StudentController {

    constructor(private studentServices:StudentService){}


     async signup(student:Students):Promise<void>{
        await this.studentServices.signup(student)
     }


     
async login(email: string, password: string): Promise<Students | null> {
    return await this.studentServices.login(email, password);
}




   async addStudent(student:Students):Promise<void>{
       await this.studentServices.addStudent(student)
    }

    async getAllStudents():Promise<Students[]>{
        return await this.studentServices.getAllStudents();
    }

   async getStudentById(id:number): Promise< Students | null > {
        return await this.studentServices.getStudentById(id)
    }

    async updateStudent(id: number, updatedStudent: Partial<Students>): Promise<boolean> {
    return await this.studentServices.updateStudent(id, updatedStudent);
}

 
async deleteStudent(id: number): Promise<boolean> {
    return await this.studentServices.deleteStudent(id);
}






}

 export default StudentController;