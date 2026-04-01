const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Item = require("../models/Item");
const authMiddleware = require("../middleware/auth");

// Multer setup for image uploads
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `item_${Date.now()}${ext}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// GET all items (with search & filter)
router.get("/", async (req, res) => {
  try {
    const { type, category, search, status } = req.query;
    let query = {};

    if (type && type !== "all") query.type = type;
    if (category && category !== "all") query.category = category;
    if (status && status !== "all") query.status = status;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
      ];
    }

    const items = await Item.find(query)
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 });

    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// GET single item
router.get("/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate("postedBy", "name email phone");
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST create item
router.post("/", authMiddleware, upload.single("image"), async (req, res) => {
  try {
    const { title, description, category, type, location, date, contact } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : "";

    const item = new Item({
      title,
      description,
      category,
      type,
      location,
      date,
      contact,
      image,
      postedBy: req.user.id,
    });

    await item.save();
    const populated = await item.populate("postedBy", "name email");
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// PUT update item status
router.put("/:id/status", authMiddleware, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (item.postedBy.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });

    item.status = req.body.status;
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE item
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (item.postedBy.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });

    if (item.image) {
      const imgPath = path.join(__dirname, "..", item.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await item.deleteOne();
    res.json({ message: "Item deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET user's own items
router.get("/user/my-items", authMiddleware, async (req, res) => {
  try {
    const items = await Item.find({ postedBy: req.user.id }).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
