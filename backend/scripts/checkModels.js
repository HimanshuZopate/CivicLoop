
import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../src/config/db.js";

import User from "../src/models/User.js";
import Complaint from "../src/models/Complaint.js";
import Department from "../src/models/Department.js";
import Assignment from "../src/models/Assignment.js";
import Notification from "../src/models/Notification.js";

const checkModels = async () => {
    try{
        await connectDB();

        const models = [
            User,
            Complaint,
            Department,
            Assignment,
            Notification
        ];

        for(const model of models){
            await model.init();
            console.log(`✓ ${model.modelName} model verified`)
        }

        console.log("\nAll five models initialized successfully!");
    }catch(error){
        console.error("Model verification failed:", error.message);
        process.exitCode = 1;
    }finally{
        await mongoose.disconnect();
    }
};

checkModels();