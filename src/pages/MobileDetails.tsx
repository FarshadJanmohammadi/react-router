import React from "react";
import { useParams } from "react-router";

const MobileDetails = () => {
  const { id } = useParams();

  return <div>MobileDetails {id}</div>;
};

export default MobileDetails;
