const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/users', require('./routes/users'));
app.use('/api/zones', require('./routes/zones'));

sequelize.sync().then(() => {
  app.listen(3000, () => console.log('✅ Server running on http://localhost:3000'));
});
