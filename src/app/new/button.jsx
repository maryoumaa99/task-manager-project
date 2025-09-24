// components/PrimaryButton.jsx
import React from "react";

export default function PrimaryButton({ children, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
    >
      click
    </button>
  );
}
