const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const { protect } = require("../middleware/authMiddleware");

// ✅ Import all issue controller functions properly
const {
  createIssue,
  getMyIssues,
  getAllIssues,
  updateStatus,
} = require("../controllers/issueController");

// ✅ Multer config for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// ✅ Routes

// Create new issue (Citizen)
router.post("/", protect, upload.single("image"), createIssue);

// Get user’s own issues
router.get("/my", protect, getMyIssues);

// Get all issues (Admin)
router.get("/all", protect, getAllIssues);

// Update issue status (Admin)
router.put("/:id/status", protect, updateStatus);

module.exports = router;
