/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import axios from "axios";
import Blog from "./Blog";
import { makeStyles } from "@mui/styles";
import config from "../config";

const useStyles = makeStyles(() => ({
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    margin: "20px auto",
    width: "80%",
  },
}));

const UserBlogs = () => {
  const classes = useStyles();
  const [user, setUser] = useState();
  const id = localStorage.getItem("userId");

  const sendRequest = async () => {
    // FIXED: try/catch instead of .catch() so res is never undefined
    try {
      const res = await axios.get(`${config.BASE_URL}/api/blogs/user/${id}`);
      return res.data;
    } catch (err) {
      console.error("Failed to fetch user blogs:", err);
      return null;
    }
  };

  useEffect(() => {
    sendRequest().then((data) => {
      // FIXED: guard against null/undefined before setting state
      if (data?.user) {
        setUser(data.user);
      }
    });
  }, []);

  return (
    <div className={classes.container}>
      {user && user.blogs && user.blogs.length === 0 && (
        <p>No blogs yet. Add your first blog!</p>
      )}
      {user &&
        user.blogs &&
        user.blogs.map((blog, index) => (
          <Blog
            key={blog._id || index}
            id={blog._id}
            isUser={true}
            title={blog.title}
            desc={blog.desc}
            img={blog.img}
            user={user.name}
          />
        ))}
    </div>
  );
};

export default UserBlogs;