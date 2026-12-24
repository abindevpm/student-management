import type { Students } from "../models/StudentModel";
import bcrypt from "bcrypt";


class StudentService {

    private students: Students[] = [];

    async signup(student:Students):Promise<void>{

        const hashedPassword = await bcrypt.hash(student.passwordHash,10);

         const newStudent = {
            ...student,
            passwordHash:hashedPassword
         };

         this.students.push(newStudent)


    }










    addStudent(student:Students):void {
        this.students.push(student)
    }

    getAllStudents():Students[]{
        return this.students
    }

    getStudentById(id:number):Students | undefined{
        return this.students.find(student=>student.id === id);
    }

    updateStudent(id:number,updatedStudent:Students):boolean{
        const index = this.students.findIndex(student=>student.id === id);


         if(index === -1){
            return false
         }

         this.students[index] = updatedStudent

         return true

    }


    deleteStudent(id:number):boolean{

        const index = this.students.findIndex(student=>student.id === id);

         if(index === -1){
            return false
         }

         this.students.splice(index,1)

         return true

    }




 



}

export default StudentService;