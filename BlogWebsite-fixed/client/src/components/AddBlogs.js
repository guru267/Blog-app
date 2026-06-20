import { Box, Button, InputLabel, TextField, Typography, Alert } from "@mui/material";
import axios from "axios";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import config from "../config";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStyles } from "./utils";

const labelStyles = { mb: 1, mt: 2, fontSize: "24px", fontWeight: "bold" };

const AddBlogs = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    title: "",
    description: "",
    imageURL: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setInputs((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
    setError("");
  };

  const sendRequest = async () => {
  try {
    const res = await axios.post(`${config.BASE_URL}/api/blogs/add`, {
      title: inputs.title,
      desc: inputs.description,
      img: inputs.imageURL.trim() === ""
        ? "https://images.unsplash.com/photo-1518770660439-4636190af475"
        : inputs.imageURL,
      user: localStorage.getItem("userId"),
    });

    return res.data;
  } catch (err) {
    console.error("Add blog failed:", err);
    return null;
  }
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    // FIXED: block base64 image strings — only allow URLs
    if (inputs.imageURL.startsWith("data:")) {
      setError("Please enter an image URL (e.g. https://example.com/image.jpg), not a base64 image.");
      return;
    }

    try {
      const data = await sendRequest();

if (data) {
  navigate("/myBlogs");   // ✅ only on success
} else {
  setError("Failed to add blog. Try again.");
}
    } catch (err) {
      console.error("Failed to add blog:", err);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <Box
          borderRadius={10}
          boxShadow="10px 10px 20px #ccc"
          padding={3}
          margin={"auto"}
          marginTop={3}
          display="flex"
          flexDirection={"column"}
          width={"80%"}
        >
          <Typography
            className={classes.font}
            padding={3}
            color="grey"
            variant="h2"
            textAlign={"center"}
          >
            Post Your Blog
          </Typography>

          {/* FIXED: show error message if base64 is entered */}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <InputLabel className={classes.font} sx={labelStyles}>
            Title
          </InputLabel>
          <TextField
            className={classes.font}
            name="title"
            onChange={handleChange}
            value={inputs.title}
            margin="auto"
            variant="outlined"
            fullWidth
            required
          />
          <InputLabel className={classes.font} sx={labelStyles}>
            Description
          </InputLabel>
          <TextareaAutosize
            className={classes.font}
            name="description"
            onChange={handleChange}
            minRows={10}
            variant="outlined"
            value={inputs.description}
          />
          <InputLabel className={classes.font} sx={labelStyles}>
            Image URL
          </InputLabel>
          <TextField
            className={classes.font}
            name="imageURL"
            onChange={handleChange}
            value={inputs.imageURL}
            margin="auto"
            variant="outlined"
            fullWidth
            placeholder="https://example.com/image.jpg  (leave empty for default)"
            helperText="Enter a web image URL only, not a base64 string"
          />
          <Button
            sx={{ mt: 2, borderRadius: 4 }}
            variant="contained"
            type="submit"
          >
            Submit
          </Button>
        </Box>
      </form>
    </div>
  );
};

export default AddBlogs;