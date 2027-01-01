const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createDocument,
  getDocuments,
  getDocumentById,
  updateDocument,
  deleteDocument
} = require("../controllers/documentController");

router.post("/:workspaceId", protect, createDocument);
router.get("/:workspaceId", protect, getDocuments);
router.get("/single/:documentId", protect, getDocumentById);
router.put("/update/:documentId", protect, updateDocument);
router.delete("/delete/:documentId", protect, deleteDocument);
module.exports = router;