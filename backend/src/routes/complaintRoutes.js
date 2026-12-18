import express from "express";

import {
    createComplaint,
    getMyComplaints,
    getComplaintById,
    updateComplaintStatus,
    getAllComplaints
} from "../controllers/complaintController.js";

import {
    protect,
    authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Create a complaint
router.post(
    "/",
    protect,
    authorize("citizen"),
    createComplaint
);

// Get all complaints of logged-in citizen
router.get(
    "/my-complaints",
    protect,
    authorize("citizen"),
    getMyComplaints
);

// Get a single complaint by ID
router.get(
    "/:id",
    protect,
    authorize("citizen"),
    getComplaintById
);

// Update complaint status
router.patch(
    "/:id/status",
    protect,
    authorize("admin"),
    updateComplaintStatus
);

// Get all complaints - Admin
router.get(
    "/",
    protect,
    authorize("admin"),
    getAllComplaints
);

export default router;