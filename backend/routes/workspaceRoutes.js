const express = require("express");
const router = express.Router();

const {
    createWorkspace,
    getWorkspaces,
    updateWorkspace,
    deleteWorkspace,
    addMember,
    removeMember,
    updateMemberRole
} = require("../controllers/workspaceController");

const protect = require("../middleware/authMiddleware");

router.post("/", protect, createWorkspace);
router.get("/", protect, getWorkspaces);
router.put("/:id", protect, updateWorkspace);
router.delete("/:id", protect, deleteWorkspace);

router.post("/:id/members", protect, addMember);
router.delete("/:id/members/:memberId", protect, removeMember);
router.patch("/:id/members/:memberId/role", protect, updateMemberRole);

module.exports = router;