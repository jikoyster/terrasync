import React from 'react';
import './App.css';
import UserTable from './components/UserTable';
import ZoneTable from './components/ZoneTable';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Terrasync Dashboard</h1>
      <UserTable />
      <ZoneTable />
    </div>
  );
}

export default App;
