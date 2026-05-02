import { useState } from "react";

const initial = { hotelId: "", name: "", location: "", totalRooms: "", registeredDate: "", status: "" };

function UpdateHotel() {
  const [form, setForm] = useState(initial);
  const [msg, setMsg] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      const res = await fetch("http://localhost:8080/hotel/updatehotel", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, hotelId: Number(form.hotelId), totalRooms: Number(form.totalRooms) }),
      });
      const text = await res.text();
      setMsg({ type: res.ok ? "success" : "error", text });
      if (res.ok) setForm(initial);
    } catch {
      setMsg({ type: "error", text: "Could not connect to server." });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div><label>Hotel ID</label><input name="hotelId" value={form.hotelId} onChange={handleChange} placeholder="Existing Hotel ID" required /></div>
      <div><label>Name</label><input name="name" value={form.name} onChange={handleChange} placeholder="Updated name" required /></div>
      <div><label>Location</label><input name="location" value={form.location} onChange={handleChange} placeholder="City" /></div>
      <div><label>Total Rooms</label><input name="totalRooms" type="number" value={form.totalRooms} onChange={handleChange} placeholder="e.g. 150" /></div>
      <div><label>Registered Date</label><input name="registeredDate" type="date" value={form.registeredDate} onChange={handleChange} /></div>
      <div>
        <label>Status</label>
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="">-- Select --</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>
      <button type="submit">Update Hotel</button>
      {msg && <div className={`message ${msg.type}`}>{msg.text}</div>}
    </form>
  );
}

export default UpdateHotel;
