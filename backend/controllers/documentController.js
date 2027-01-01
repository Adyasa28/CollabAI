const Document = require("../models/Document");
const Workspace = require("../models/Workspace");

// Create Document
const createDocument = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const { title, content } = req.body;

    const workspace = await Workspace.findOne({
      _id: workspaceId,
      owner: req.user.id
    });

    if (!workspace) {
      return res.status(404).json({
        message: "Workspace not found"
      });
    }

    const document = await Document.create({
      title,
      content,
      workspace: workspaceId,
      createdBy: req.user.id
    });

    res.status(201).json({
      message: "Document created successfully",
      document
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get All Documents
const getDocuments = async (req, res) => {
  try {
    const { workspaceId } = req.params;

    const workspace = await Workspace.findOne({
      _id: workspaceId,
      owner: req.user.id
    });

    if (!workspace) {
      return res.status(404).json({
        message: "Workspace not found"
      });
    }

    const documents = await Document.find({
      workspace: workspaceId
    });

    res.status(200).json(documents);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get Single Document
const getDocumentById = async (req, res) => {
  try {
    const { documentId } = req.params;

    const document = await Document.findById(documentId);

    if (!document) {
      return res.status(404).json({
        message: "Document not found"
      });
    }

    const workspace = await Workspace.findOne({
      _id: document.workspace,
      owner: req.user.id
    });

    if (!workspace) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    res.status(200).json(document);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// Update Document
const updateDocument = async (req, res) => {
  try {
    const { documentId } = req.params;
    const { title, content } = req.body;

    const document = await Document.findById(documentId);

    if (!document) {
      return res.status(404).json({
        message: "Document not found"
      });
    }

    const workspace = await Workspace.findOne({
      _id: document.workspace,
      owner: req.user.id
    });

    if (!workspace) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    if (title !== undefined) {
      document.title = title;
    }

    if (content !== undefined) {
      document.content = content;
    }

    await document.save();

    res.status(200).json({
      message: "Document updated successfully",
      document
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Delete Document
const deleteDocument = async (req, res) => {
  try {
    const { documentId } = req.params;

    const document = await Document.findById(documentId);

    if (!document) {
      return res.status(404).json({
        message: "Document not found"
      });
    }

    const workspace = await Workspace.findOne({
      _id: document.workspace,
      owner: req.user.id
    });

    if (!workspace) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    await document.deleteOne();

    res.status(200).json({
      message: "Document deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
module.exports = {
  createDocument,
  getDocuments,
  getDocumentById,
   updateDocument,
   deleteDocument
};