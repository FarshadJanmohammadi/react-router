import React from "react";
import { Link } from "react-router";

const Home = () => {
  return (
    <div>
      <h1 className="text-8xl ">Home page</h1>

      <Link
        state={{
          username: "linus",
        }}
        to="/dashboard"
      >
        Go To Dashboard
      </Link>
    </div>
  );
};

export default Home;
