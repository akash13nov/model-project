import React from "react";

const Model = ({ model, setModel, title, description }) => {
  return (
    <>
      {model && (
        <div className="model-box">
          <button
            onClick={() => {
              setModel(false);
            }}
            className="close-model"
          >
            ❌
          </button>
          <h1>⚠️ {title}</h1>
          <p>{description}</p>
          <div className="model-button">
            <button>No</button>
            <button>Yes</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Model;
