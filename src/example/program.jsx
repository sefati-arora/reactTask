import React, { useState, useEffect } from 'react';
import "./program.css";

function Example() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [entries, setEntries] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  // Load entries from localStorage on mount
  useEffect(() => {
    const storedEntries = localStorage.getItem("entries");
    if (storedEntries) setEntries(JSON.parse(storedEntries));
  }, []);

  // Save entries to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("entries", JSON.stringify(entries));
  }, [entries]);

  const handleSaveOrUpdate = () => {
    if (!name || !email) return;
    if (isEditing) {
      const updatedEntries = [...entries];
      updatedEntries[editIndex] = { name, email };
      setEntries(updatedEntries);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      setEntries([...entries, { name, email }]); // add a new row
    }

    setName("");
    setEmail("");
  };

  const handleEdit = (index) => {
    setName(entries[index].name);
    setEmail(entries[index].email);
    setIsEditing(true);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updatedEntries = entries.filter((_, i) => i !== index);
    setEntries(updatedEntries);
  };

  return (
    <>
      <div className="program">
        <h6>Name</h6>
        <input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <h6>Email</h6>
        <input
          type="text"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={handleSaveOrUpdate}>
          {isEditing ? "UPDATE" : "SAVE"}
        </button>
      </div>

      <div className="box1">
        <h3>Stored Data</h3>
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, index) => (
              <tr key={index}>
                <td>{entry.name}</td>
                <td>{entry.email}</td>
                <td>
                  <button className='btn1' onClick={() => handleDelete(index)}>DELETE</button>
                  <button className='btn2' onClick={() => handleEdit(index)}>EDIT</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Example;
