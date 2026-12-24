import Student from "../models/StudentModel";
import type { Students } from "../models/StudentModel";
import bcrypt from "bcrypt";

class StudentService {

    
    async signup(student: Students): Promise<void> {

        const hashedPassword = await bcrypt.hash(student.passwordHash, 10);

        await Student.create({
            ...student,
            passwordHash: hashedPassword
        });
    }



//     async login(email:string,password:string):Promise<Students | null>{

//         const student = await Student.findOne({email});

//         if(!student){
//             return {
//                 status:"email_not _found"
//             }
//         }

//         const isPasswordCorrect = await bcrypt.compare(
//             password,
//             student.passwordHash
//         );

//         if(!isPasswordCorrect){
//             return {
//                 status:"incorrect password"
//             }
//         }

//    return {
//     status:"success",
//     student:student.toObject()
//    }

//     }




async login(email: string, password: string): Promise<Students | null> {

    const student = await Student.findOne({ email });

    if (!student) {
        return null;
    }

    const isPasswordCorrect = await bcrypt.compare(
        password,
        student.passwordHash
    );

    if (!isPasswordCorrect) {
        return null;
    }

    return student;
}


















    
    async addStudent(student: Students): Promise<void> {

        await Student.create(student);
    }

    
    async getAllStudents(): Promise<Students[]> {

        return await Student.find();
    }

    
    async getStudentById(id: number): Promise<Students | null> {

        return await Student.findOne({ id });
    }


    async updateStudent(id: number, updatedStudent: Partial<Students>): Promise<boolean> {

        const result = await Student.findOneAndUpdate(
            { id },
            { $set: updatedStudent },
            { new: true }
        );

        return result !== null;
    }


    async deleteStudent(id: number): Promise<boolean> {

        const result = await Student.findOneAndDelete({ id });

        return result !== null;
    }
}

export default StudentService;