const Workspace = require("../models/Workspace");
const User = require("../models/User");
exports.createWorkspace = async (req, res) => {
    try {
        const { name, description } = req.body;

        const workspace = await Workspace.create({
            name,
            description,
            owner: req.user.id
        });

        res.status(201).json({
            message: "Workspace created successfully",
            workspace
        });

    } catch (error) {
        res.status(500).json({
            message: "Workspace creation failed",
            error: error.message
        });
    }
};

exports.getWorkspaces = async (req, res) => {
    try {
        const workspaces = await Workspace.find({
            owner: req.user.id
        });

        res.status(200).json({
            message: "Workspaces fetched successfully",
            workspaces
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch workspaces",
            error: error.message
        });
    }
};
exports.updateWorkspace = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        const workspace = await Workspace.findOneAndUpdate(
            { _id: id, owner: req.user.id },
            { name, description },
            { new: true, runValidators: true }
        );

        if (!workspace) {
            return res.status(404).json({
                message: "Workspace not found"
            });
        }

        res.status(200).json({
            message: "Workspace updated successfully",
            workspace
        });

    } catch (error) {
        res.status(500).json({
            message: "Workspace update failed",
            error: error.message
        });
    }
};
exports.deleteWorkspace = async (req, res) => {
    try {
        const { id } = req.params;

        const workspace = await Workspace.findOneAndDelete({
            _id: id,
            owner: req.user.id
        });

        if (!workspace) {
            return res.status(404).json({
                message: "Workspace not found"
            });
        }

        res.status(200).json({
            message: "Workspace deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Workspace deletion failed",
            error: error.message
        });
    }
};
exports.addMember = async (req, res) => {
    try {
        const { id } = req.params;
        const { email, role } = req.body;

        const workspace = await Workspace.findOne({
            _id: id,
            owner: req.user.id
        });

        if (!workspace) {
            return res.status(404).json({
                message: "Workspace not found"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (workspace.owner.toString() === user._id.toString()) {
            return res.status(400).json({
                message: "Owner is already part of the workspace"
            });
        }

        const existingMember = workspace.members.some(
            member => member.user.toString() === user._id.toString()
        );

        if (existingMember) {
            return res.status(400).json({
                message: "User is already a member"
            });
        }

        workspace.members.push({
            user: user._id,
            role: role || "viewer"
        });

        await workspace.save();

        res.status(200).json({
            message: "Member added successfully",
            workspace
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add member",
            error: error.message
        });
    }
};

exports.removeMember = async (req, res) => {
    try {
        const { id, memberId } = req.params;

        const workspace = await Workspace.findOne({
            _id: id,
            owner: req.user.id
        });

        if (!workspace) {
            return res.status(404).json({
                message: "Workspace not found"
            });
        }

        const member = workspace.members.find(
            member => member.user.toString() === memberId
        );

        if (!member) {
            return res.status(404).json({
                message: "Member not found"
            });
        }

        workspace.members = workspace.members.filter(
            member => member.user.toString() !== memberId
        );

        await workspace.save();

        res.status(200).json({
            message: "Member removed successfully",
            workspace
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to remove member",
            error: error.message
        });
    }
};

exports.updateMemberRole = async (req, res) => {
    try {
        const { id, memberId } = req.params;
        const { role } = req.body;

        const allowedRoles = ["admin", "editor", "viewer"];

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                message: "Invalid role"
            });
        }

        const workspace = await Workspace.findOne({
            _id: id,
            owner: req.user.id
        });

        if (!workspace) {
            return res.status(404).json({
                message: "Workspace not found"
            });
        }

        const member = workspace.members.find(
            member => member.user.toString() === memberId
        );

        if (!member) {
            return res.status(404).json({
                message: "Member not found"
            });
        }

        member.role = role;

        await workspace.save();

        res.status(200).json({
            message: "Member role updated successfully",
            workspace
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update member role",
            error: error.message
        });
    }
};