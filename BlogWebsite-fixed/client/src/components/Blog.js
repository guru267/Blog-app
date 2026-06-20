import {
  Avatar,
  Box,
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  IconButton,
  Typography,
} from "@mui/material";
import React from "react";
import ModeEditOutlineIcon from "@mui/icons-material/ModeEditOutline";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useStyles } from "./utils";
import config from "../config";

const Blog = ({ title, desc, img, user, isUser, id }) => {
  const classes = useStyles();
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/myBlogs/${id}`);
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`${config.BASE_URL}/api/blogs/${id}`);
      navigate(0);
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <Box sx={{ width: "100%", maxWidth: 600, margin: "auto", mt: 2 }}>
      <Card
        sx={{
          width: "100%",           // FIXED: use full width of parent box
          padding: 2,
          boxShadow: "5px 5px 10px #ccc",
          ":hover": {
            boxShadow: "10px 10px 20px #ccc",
          },
        }}
      >
        {isUser && (
          <Box display="flex" justifyContent="flex-end">
            <IconButton onClick={handleEdit}>
              <ModeEditOutlineIcon color="warning" />
            </IconButton>
            <IconButton onClick={handleDelete}>
              <DeleteForeverIcon color="error" />
            </IconButton>
          </Box>
        )}
        <CardHeader
          avatar={
            <Avatar
              className={classes.font}
              sx={{ bgcolor: "red" }}
              aria-label="user"
            >
              {user ? user.charAt(0) : ""}
            </Avatar>
          }
          title={
            // FIXED: show full title with proper wrapping
            <Typography variant="h6" sx={{ fontWeight: "bold", wordBreak: "break-word" }}>
              {title}
            </Typography>
          }
        />
        {/* FIXED: image now fills full card width and has correct aspect ratio */}
        <CardMedia
          component="img"
          image={img}
          alt={title}
          sx={{
            width: "100%",
            height: 250,
            objectFit: "cover",
            borderRadius: 1,
          }}
        />
        <CardContent>
          <hr />
          <Typography
            className={classes.font}
            variant="body1"
            color="text.secondary"
            sx={{ wordBreak: "break-word", mt: 1 }}
          >
            <b>{user}</b> {": "} {desc}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Blog;