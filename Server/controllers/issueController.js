const Issue = require("../models/Issue");

// ✅ Create issue
exports.createIssue = async (req, res) => {
  try {
    const { title, description, category, address, lat, lng } = req.body;

    const issue = await Issue.create({
      title,
      description,
      category,
      address,
      location: {
        lat: parseFloat(lat),
        lng: parseFloat(lng),
      },
      image: req.file?.filename || null,
      user: req.user.id,
    });

    res.json(issue);
  } catch (err) {
    console.error("❌ Error creating issue:", err);
    res.status(500).json({ message: "Failed to create issue" });
  }
};

// ✅ Get issues of logged-in user
exports.getMyIssues = async (req, res) => {
  try {
    const issues = await Issue.find({ user: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(issues);
  } catch (err) {
    console.error("❌ Error fetching user issues:", err);
    res.status(500).json({ message: "Failed to fetch issues" });
  }
};

// ✅ Get all issues (for Admin dashboard)
exports.getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json(issues);
  } catch (err) {
    console.error("❌ Error fetching all issues:", err);
    res.status(500).json({ message: "Failed to fetch issues" });
  }
};

// ✅ Update issue status (for Admin)
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const issue = await Issue.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!issue) return res.status(404).json({ message: "Issue not found" });

    res.json(issue);
  } catch (err) {
    console.error("❌ Error updating issue:", err);
    res.status(500).json({ message: "Failed to update status" });
  }
};
// ✅ Get all issues (for Admin dashboard)
exports.getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 }); // newest first
    res.json(issues);
  } catch (err) {
    console.error("❌ Error fetching all issues:", err);
    res.status(500).json({ message: "Failed to fetch issues" });
  }
};
