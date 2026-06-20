import React from "react";
import axios from "axios";
import config from "../config";

// FIX: pass blogId back to onDelete callback so parent can update state correctly
const DeleteButton = ({ blogId, onDelete }) => {
  const handleDelete = async () => {
    try {
      await axios.delete(`${config.BASE_URL}/api/blogs/${blogId}`);
      onDelete(blogId); // FIX: was onDelete() — now passes blogId
    } catch (error) {
      console.error("Error deleting blog:", error);
    }
  };

  return <button onClick={handleDelete}>Delete</button>;
};

export default DeleteButton;
