import React from "react";
import Navigation from "../components/Navigation";
import PostMessage from "../components/PostMessage";
import AddMessage from "../components/AddMessage";
import AuthorList from "../components/AuthorList";

const Home = () => {
  return (
    <div className="home">
      <Navigation />
      <AddMessage />
      <AuthorList />
      <PostMessage />
    </div>
  );
};

export default Home;
