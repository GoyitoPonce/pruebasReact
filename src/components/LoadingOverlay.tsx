import React from "react";
import "../App.css"; // estilos del overlay

interface LoadingOverlayProps {
  show: boolean;
  text?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ show, text }) => {
  if (!show) return null;

  return (
    <div className="overlay">
      <div className="spinner-container">
        <div className="spinner-border text-primary" role="status"></div>
        {text && <div className="mt-2 text-white">{text}</div>}
      </div>
    </div>
  );
};
