import { useEffect, useState } from "react";
import API from "../api";

const Dashboard = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    itemName: "",
    description: "",
    type: "Lost",
    location: "",
    date: "",
    contactInfo: ""
  });

  const token = localStorage.getItem("token");

  // 🔒 Protect route
  useEffect(() => {
    if (!token) {
      window.location.href = "/";
    } else {
      getItems();
    }
  }, []);

  // 📋 Get Items
  const getItems = async () => {
    try {
      const res = await API.get("/items");
      setItems(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ➕ Add Item
  const addItem = async () => {
    try {
      await API.post("/items", form, {
        headers: { Authorization: token }
      });

      alert("Item Added");

      setForm({
        itemName: "",
        description: "",
        type: "Lost",
        location: "",
        date: "",
        contactInfo: ""
      });

      getItems();
    } catch (err) {
      console.log(err);
    }
  };

  // ❌ Delete Item
  const deleteItem = async (id) => {
    try {
      await API.delete(`/items/${id}`, {
        headers: { Authorization: token }
      });

      getItems();
    } catch (err) {
      console.log(err);
    }
  };

  // 🔎 Search
  const searchItem = async (e) => {
    try {
      const res = await API.get(`/items/search?name=${e.target.value}`);
      setItems(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // 🚪 Logout
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div>
      <h2>Dashboard</h2>

      <button onClick={logout}>Logout</button>

      <h3>Add Item</h3>

      <input
        placeholder="Item Name"
        value={form.itemName}
        onChange={(e) => setForm({ ...form, itemName: e.target.value })}
      />

      <input
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option>Lost</option>
        <option>Found</option>
      </select>

      <input
        placeholder="Location"
        value={form.location}
        onChange={(e) => setForm({ ...form, location: e.target.value })}
      />

      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />

      <input
        placeholder="Contact Info"
        value={form.contactInfo}
        onChange={(e) => setForm({ ...form, contactInfo: e.target.value })}
      />

      <button onClick={addItem}>Add Item</button>

      <h3>Search</h3>
      <input placeholder="Search..." onChange={searchItem} />

      <h3>All Items</h3>

      {items.map((item) => (
        <div key={item._id}>
          <p><b>{item.itemName}</b> ({item.type})</p>
          <p>{item.description}</p>
          <p>{item.location}</p>

          <button onClick={() => deleteItem(item._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;