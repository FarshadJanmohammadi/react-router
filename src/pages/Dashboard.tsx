import React from "react";
import { useLocation } from "react-router";

const Dashboard = () => {
  const location = useLocation();

  return (
    <div>
      <h1 className="text-8xl">Dashboard Page {location.state.username}</h1>
    </div>
  );
};

export default Dashboard;
