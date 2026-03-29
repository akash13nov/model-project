import { useState } from "react";
import "./App.css";
import Model from "./components/Model";

const App = () => {
  const [model, setModel] = useState(false);
  const [editmodel, setEditModel] = useState(false);

  return (
    <div className="wrapper">
      <button
        onClick={() => {
          setModel(true);
        }}
      >
        Delete
      </button>

      <Model
        model={model}
        setModel={setModel}
        title={"Delete"}
        description={"Are you sure you want to Delete this?"}
      />

      <button
        onClick={() => {
          setEditModel(true);
        }}
      >
        Edit
      </button>
      <Model
        model={editmodel}
        setModel={setEditModel}
        title={"Edit"}
        description={"Are you sure you want to edit this?"}
      />
    </div>
  );
};

export default App;
