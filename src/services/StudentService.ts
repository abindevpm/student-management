import type { Students } from "../models/StudentModel";

class StudentService {

    private students: Students[] = [];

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