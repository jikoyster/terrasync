import React, { useEffect, useState } from 'react';
import { getZones, createZone, updateZone, deleteZone } from '../api';

const ZoneTable = () => {
  const [zones, setZones] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ zone_name: ' ', nitrogen: 0, phosphorus: 0, potassium: 0 });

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
    try{
      setFormData({ zone_name: zone.zone_name, nitrogen: zone.nitrogen, phosphorus: zone.phosphorus, potassium: zone.potassium });
    }catch(error){
      alert(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateZone(editingId, formData);
      setEditingId(null);
    } else {
      await createZone(formData);
    }
    setFormData({ zone_name: '', nitrogen: '', phosphorus: '', potassium: '' }); //set fields to default placeholder after submitting
    fetchData();
  };

  return (
    <div>
      <h2>Zones</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Zone Name" value={formData.zone_name} onChange={e => setFormData({ ...formData, zone_name: e.target.value })} required />
        <input placeholder="Nitrogen" value={formData.nitrogen} onChange={e => setFormData({ ...formData, nitrogen: e.target.value })} required />
        <input placeholder="Phosphorus" value={formData.phosphorus} onChange={e => setFormData({ ...formData, phosphorus: e.target.value })} required />
        <input placeholder="Potassium" value={formData.potassium} onChange={e => setFormData({ ...formData, potassium: e.target.value })} required />
        <button type="submit">{editingId ? 'Update' : 'Add'}</button>
      </form>
      <table border="1" cellPadding="5">
        <thead>
          <tr><th>ID</th>
          <th>Zone Name</th>
          <th>Nitrogen</th>
          <th>Phosphorus</th>
          <th>Potassium</th>
          <th colSpan="2">Actions</th></tr>
        </thead>
        <tbody>
          {zones.map(zone => (
            <tr key={zone.id}>
              <td>{zone.id}</td>
              <td>{zone.zone_name}</td>
              <td>{zone.nitrogen}</td>
              <td>{zone.phosphorus}</td>
              <td>{zone.potassium}</td>
              <td>
                <button onClick={() => handleEdit(zone)}>✏️</button>
                <button onClick={() => handleDelete(zone.id)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ZoneTable;
