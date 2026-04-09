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
        console.log('Connected.');
        const [results] = await sequelize.query("DESCRIBE Locations");
        console.log('Columns in Locations:');
        console.table(results);
    } catch (err) {
        console.error(err);
    } finally {
        await sequelize.close();
    }
}

check();
