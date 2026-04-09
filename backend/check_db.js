const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        port: process.env.DB_PORT || 3306,
        logging: false,
    }
);

async function check() {
    try {
        await sequelize.authenticate();
        console.log('Connected to ' + process.env.DB_NAME);
        const tables = ['Admins', 'Locations', 'PisowifiMachines', 'Transactions', 'MonitoringLogs'];
        for (const table of tables) {
            try {
                const [results] = await sequelize.query(`DESCRIBE ${table}`);
                const [count] = await sequelize.query(`SELECT COUNT(*) as count FROM ${table}`);
                console.log(`Columns in ${table} (Total rows: ${count[0].count}):`);
                console.table(results);
            } catch (e) {
                console.log(`Table ${table} might not exist or: ${e.message}`);
            }
        }
    } catch (err) {
        console.error(err);
    } finally {
        await sequelize.close();
    }
}

check();
