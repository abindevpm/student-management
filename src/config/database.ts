import mongoose  from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDb = async():Promise<void>=>{
    try{

        await mongoose.connect(process.env.MONGO_URI as string);

        console.log("MongoDB connected Successfully")



    }catch(error){

        console.log("MongoDB connection Failed",error)
        process.exit(1);


    }
}


export default connectDb;