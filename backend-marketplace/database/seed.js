require('dotenv').config({ quiet: true });
const fs = require('node:fs');
const path = require('node:path');
const sequelize = require('../src/config/database');
require('../src/models/Product');
(async () => { try { await sequelize.authenticate(); await sequelize.sync(); const sql = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8'); for (const statement of sql.split(';').map(s => s.trim()).filter(Boolean)) await sequelize.query(statement); console.log('Semilla aplicada en TiDB Cloud sin duplicar nombres existentes.'); } catch (error) { console.error(error.name); process.exitCode=1; } finally { await sequelize.close(); } })();
