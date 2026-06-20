import { Button, InputLabel, TextField, Typography } from "@mui/material";
import { Box } from "@mui/system";
import axios from "axios";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import config from "../config";

// FIX: Replaced the broken Bootstrap placeholder with a proper working component
const UpdateBlog = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [inputs, setInputs] = useState({ title: "", desc: "" });

  const handleChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${config.BASE_URL}/api/blogs/update/${id}`, {
        title: inputs.title,
        desc: inputs.desc,
      });
      navigate("/myBlogs");
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <Box
          borderRadius={10}
          boxShadow="10px 10px 20px #ccc"
          padding={3}
          margin="auto"
          marginTop={3}
          display="flex"
          flexDirection="column"
          width="80%"
        >
          <Typography padding={3} color="grey" variant="h2" textAlign="center">
            Update Blog
          </Typography>
          <InputLabel sx={{ mb: 1, mt: 2, fontSize: "20px", fontWeight: "bold" }}>
            Title
          </InputLabel>
          <TextField
            name="title"
            onChange={handleChange}
            value={inputs.title}
            variant="outlined"
            fullWidth
            required
          />
          <InputLabel sx={{ mb: 1, mt: 2, fontSize: "20px", fontWeight: "bold" }}>
            Description
          </InputLabel>
          <TextField
            name="desc"
            onChange={handleChange}
            value={inputs.desc}
            variant="outlined"
            multiline
            rows={4}
            fullWidth
            required
          />
          <Button sx={{ mt: 2, borderRadius: 4 }} variant="contained" color="warning" type="submit">
            Update
          </Button>
        </Box>
      </form>
    </div>
  );
};

export default UpdateBlog;
