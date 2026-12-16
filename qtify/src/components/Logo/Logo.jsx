
import React from "react";
import LogoImage from "../../assets/logo.png";

function Logo() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        marginLeft: "0px",
      }}
    >
      <img
        src={LogoImage}
        alt="QTify Logo"
        width="67"
        style={{
          display: "block",
          height: "auto",
        }}
      />
    </div>
  );
}

export default Logo;
