import Complaint from "../models/Complaint.js";
import Department from "../models/Department.js";

// @desc    Create a new complaint
// @route   POST /api/complaints
// @access  Private - Citizen

// Get complaints of logged-in citizen


export const createComplaint = async (req, res) => {
  try {
    const { title, description, category, location } = req.body;

    // 1. Validate required fields
    if (!title || !description || !location?.address) {
      return res.status(400).json({
        success: false,
        message: "Title, description and location are required.",
      });
    }

    // 2. Validate text lengths
    if (title.trim().length < 5 || title.trim().length > 120) {
      return res.status(400).json({
        success: false,
        message: "Title must contain 5 to 120 characters.",
      });
    }

    if (description.trim().length < 10 || description.trim().length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Description must contain 10 to 2000 characters.",
      });
    }
    // 3. Validate location coordinates
let coordinates;

if (location.coordinates !== undefined) {
    const values = location.coordinates;

    if (
        !Array.isArray(values) ||
        values.length !== 2 ||
        !values.every(Number.isFinite) ||
        values[0] < -180 ||
        values[0] > 180 ||
        values[1] < -90 ||
        values[1] > 90
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid longitude or latitude.",
        });
    }

    coordinates = {
        type: "Point",
        coordinates: values,
    };
}

    // 3. Create complaint
    const complaint = await Complaint.create({
      citizen: req.user._id,
      title: title.trim(),
      description: description.trim(),
      category: category || "other",

      // Backend-controlled values
      priority: "medium",
      status: "submitted",

      location: {
    address: location.address.trim(),
    ...(coordinates && { coordinates }),
},

      // Initial status history
      statusHistory: [
        {
          status: "submitted",
          note: "Complaint submitted successfully.",
          changedBy: req.user._id,
        },
      ],
    });

    // 4. Return response
    return res.status(201).json({
      success: true,
      message: "Complaint submitted successfully.",
      complaint,
    });
  } catch (error) {
    console.error("Create complaint error:", error.message);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};


export const getMyComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find({
            citizen: req.user._id
        })
            .sort({ createdAt: -1 })
            .select("-__v");

        return res.status(200).json({
            success: true,
            count: complaints.length,
            complaints
        });

    } catch (error) {
        console.error("Get my complaints error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};

// @desc    Get a single complaint by ID
// @route   GET /api/complaints/:id
// @access  Private - Citizen

export const getComplaintById = async (req, res) => {
    try {
        const complaint = await Complaint.findOne({
            _id: req.params.id,
            citizen: req.user._id
        })
            .populate("department", "name code")
            .select("-__v");

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint not found."
            });
        }

        return res.status(200).json({
            success: true,
            complaint
        });

    } catch (error) {
        console.error("Get complaint by ID error:", error.message);

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid complaint ID."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};

// @desc    Update complaint status
// @route   PATCH /api/complaints/:id/status
// @access  Private - Admin

export const updateComplaintStatus = async (req, res) => {
    try {
        const { status, note } = req.body;

        const allowedStatuses = [
            "under_review",
            "assigned",
            "in_progress",
            "resolved",
            "rejected",
            "closed"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid complaint status."
            });
        }

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint not found."
            });
        }

        complaint.status = status;

        complaint.statusHistory.push({
            status,
            note: note?.trim() || `Status changed to ${status}.`,
            changedBy: req.user._id,
            changedAt: new Date()
        });

        await complaint.save();

        return res.status(200).json({
            success: true,
            message: "Complaint status updated successfully.",
            complaint
        });

    } catch (error) {
        console.error("Update complaint status error:", error.message);

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid complaint ID."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};

// @desc    Get all complaints
// @route   GET /api/complaints
// @access  Private - Admin

export const getAllComplaints = async (req, res) => {
    try {
        const {
            status,
            category,
            priority,
            page = 1,
            limit = 10
        } = req.query;

        // Build filters
        const filter = {};

        if (status) filter.status = status;
        if (category) filter.category = category;
        if (priority) filter.priority = priority;

        // Pagination
        const currentPage = Math.max(1, parseInt(page, 10) || 1);
        const pageSize = Math.min(
            50,
            Math.max(1, parseInt(limit, 10) || 10)
        );

        const skip = (currentPage - 1) * pageSize;

        // Fetch complaints
        const [complaints, total] = await Promise.all([
            Complaint.find(filter)
                .populate("citizen", "fullName email phone")
                .populate("department", "name code")
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(pageSize)
                .select("-__v"),

            Complaint.countDocuments(filter)
        ]);

        return res.status(200).json({
            success: true,
            count: complaints.length,
            total,
            currentPage,
            totalPages: Math.ceil(total / pageSize),
            complaints
        });

    } catch (error) {
        console.error("Get all complaints error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};