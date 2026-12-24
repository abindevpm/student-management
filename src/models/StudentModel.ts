import mongoose, { Schema } from "mongoose";

export interface Students {
    id: number;
    name: string;
    age: number;
    email: string;
    place: string;
    passwordHash: string;
}

const studentSchema = new Schema<Students>({
    id: { type: Number, required: true },
    name: { type: String, required: true },
    age: { type: Number, required: true },
    email: { type: String, required: true },
    place: { type: String, required: true },
    passwordHash: { type: String, required: true }
});

const Student = mongoose.model<Students>("Student", studentSchema);

export default Student;