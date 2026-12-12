
import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
    {
        // Citizen who submitted the complaint
        citizen: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 5,
            maxlength: 120
        },

        description: {
            type: String,
            required: true,
            trim: true,
            minlength: 10,
            maxlength: 2000
        },

        category: {
            type: String,
            enum: [
                "road",
                "water",
                "waste",
                "streetlight",
                "drainage",
                "sanitation",
                "other"
            ],
            default: "other"
        },

        priority: {
            type: String,
            enum: ["low", "medium", "high", "urgent"],
            default: "medium"
        },

        status: {
            type: String,
            enum: [
                "submitted",
                "under_review",
                "assigned",
                "in_progress",
                "resolved",
                "rejected",
                "closed"
            ],
            default: "submitted"
        },

        department: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Department",
            default: null
        },

        // Images uploaded through Cloudinary
        images: [
            {
                url: {
                    type: String,
                    required: true
                },
                publicId: {
                    type: String
                }
            }
        ],

        // Complaint location
        location: {
            address: {
                type: String,
                required: true,
                trim: true
            },

            coordinates: {
                type: {
                    type: String,
                    enum: ["Point"],
                    default: "Point"
                },
                coordinates: {
                    type: [Number],
                    default: undefined
                }
            }
        },

        // AI-generated suggestions
        aiAnalysis: {
            summary: {
                type: String,
                default: null
            },

            suggestedCategory: {
                type: String,
                default: null
            },

            suggestedPriority: {
                type: String,
                default: null
            },

            confidence: {
                type: Number,
                min: 0,
                max: 1,
                default: null
            },

            analyzedAt: {
                type: Date,
                default: null
            }
        },

        // Record every status change
        statusHistory: [
            {
                status: {
                    type: String,
                    enum: [
                        "submitted",
                        "under_review",
                        "assigned",
                        "in_progress",
                        "resolved",
                        "rejected",
                        "closed"
                    ],
                    required: true
                },

                note: {
                    type: String,
                    trim: true,
                    default: ""
                },

                changedBy: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "User"
                },

                changedAt: {
                    type: Date,
                    default: Date.now
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

// Geospatial index for location-based searches
complaintSchema.index({
    "location.coordinates": "2dsphere"
});

const Complaint = mongoose.model(
    "Complaint",
    complaintSchema
);

export default Complaint;
