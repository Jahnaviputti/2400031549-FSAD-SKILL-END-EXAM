import { useState } from "react";
import AddHotel from "./components/AddHotel";
import UpdateHotel from "./components/UpdateHotel";
import "./App.css";

function App() {
  const [tab, setTab] = useState("add");

  return (
    <div className="container">
      <h1>Hotel Management</h1>
      <div className="tabs">
        <button className={tab === "add" ? "active" : ""} onClick={() => setTab("add")}>Add Hotel</button>
        <button className={tab === "update" ? "active" : ""} onClick={() => setTab("update")}>Update Hotel</button>
      </div>
      {tab === "add" ? <AddHotel /> : <UpdateHotel />}
    </div>
  );
}

export default App;
