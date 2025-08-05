import React, { useEffect, useState } from 'react';
import { getZones, createZone, updateZone, deleteZone } from '../api';

const ZoneTable = () => {
  const [zones, setZones] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ zoneName: '', description: '' });

  const fetchData = async () => {
    const res = await getZones();
    setZones(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    await deleteZone(id);
    fetchData();
  };

  const handleEdit = (zone) => {
    setEditingId(zone.id);
    setFormData({ zoneName: zone.zoneName, description: zone.description });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateZone(editingId, formData);
      setEditingId(null);
    } else {
      await createZone(formData);
    }
    setFormData({ zoneName: '', description: '' });
    fetchData();
  };

  return (
    <div>
      <h2>Zones</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Zone Name" value={formData.zoneName} onChange={e => setFormData({ ...formData, zoneName: e.target.value })} required />
        <input placeholder="Description" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required />
        <button type="submit">{editingId ? 'Update' : 'Add'}</button>
      </form>
      <table border="1" cellPadding="5">
        <thead>
          <tr><th>ID</th><th>Zone Name</th><th>Description</th><th colSpan="2">Actions</th></tr>
        </thead>
        <tbody>
          {zones.map(zone => (
            <tr key={zone.id}>
              <td>{zone.id}</td>
              <td>{zone.zoneName}</td>
              <td>{zone.description}</td>
              <td><button onClick={() => handleEdit(zone)}>✒️ Edit</button></td>
              <td><button onClick={() => handleDelete(zone.id)}>❌ Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ZoneTable;
