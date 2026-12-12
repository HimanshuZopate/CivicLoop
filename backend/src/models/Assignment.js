
import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
    {
        complaint: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Complaint",
            required: true
        },

        officer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        department: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Department",
            required: true
        },

        assignedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        status: {
            type: String,
            enum: [
                "assigned",
                "in_progress",
                "completed",
                "cancelled"
            ],
            default: "assigned"
        },

        assignedAt: {
            type: Date,
            default: Date.now
        },

        dueDate: {
            type: Date,
            default: null
        },

        startedAt: {
            type: Date,
            default: null
        },

        completedAt: {
            type: Date,
            default: null
        },

        resolutionNote: {
            type: String,
            trim: true,
            maxlength: 2000,
            default: ""
        },

        evidence: [
            {
                url: {
                    type: String,
                    required: true
                },

                publicId: {
                    type: String
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

// Useful indexes for retrieving assignments
assignmentSchema.index({
    officer: 1,
    status: 1
});

assignmentSchema.index({
    complaint: 1,
    createdAt: -1
});

const Assignment = mongoose.model(
    "Assignment",
    assignmentSchema
);

export default Assignment;
