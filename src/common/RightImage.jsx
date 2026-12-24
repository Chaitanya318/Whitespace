import React from "react";
import Button from "./Button";

const RightImage = ({ heading, info, buttonText }) => {
  return (
    <div className="flex items-center">
      <div className="w-1/2">
        <h3>{heading}</h3>
        <p>{info}</p>
        <Button text={buttonText} />
      </div>
      <div className="w-1/2">
        <img src="blueDiv.webp" alt="Image" />
      </div>
    </div>
  );
};

export default RightImage;
