require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Sequelize, DataTypes } = require('sequelize');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Middleware to convert empty strings to null for better DB handling
app.use((req, res, next) => {
    if (req.body && typeof req.body === 'object') {
        for (const key in req.body) {
            if (req.body[key] === '') {
                req.body[key] = null;
            }
        }
    }
    next();
});

// Database Connection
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

// Define Models
const Admin = sequelize.define('Admin', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
    contact_number: { type: DataTypes.STRING }
}, { tableName: 'Admins' });

const Location = sequelize.define('Location', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING },
    city: { type: DataTypes.STRING },
    dateInstalled: { type: DataTypes.DATEONLY }
}, { tableName: 'Locations' });

const PisowifiMachine = sequelize.define('PisowifiMachine', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    machine_name: { type: DataTypes.STRING, allowNull: false },
    ip_address: { type: DataTypes.STRING },
    status: { type: DataTypes.STRING },
    installation_date: { type: DataTypes.DATEONLY },
    location_id: { type: DataTypes.INTEGER },
    admin_id: { type: DataTypes.INTEGER }
}, { tableName: 'PisowifiMachines' });

const Transaction = sequelize.define('Transaction', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    time_start: { type: DataTypes.DATE },
    time_end: { type: DataTypes.DATE },
    amount: { type: DataTypes.FLOAT },
    date: { type: DataTypes.DATEONLY },
    machine_id: { type: DataTypes.INTEGER }
}, { tableName: 'Transactions' });

const MonitoringLog = sequelize.define('MonitoringLog', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    status: { type: DataTypes.STRING },
    data_usage: { type: DataTypes.FLOAT },
    active_users: { type: DataTypes.INTEGER },
    date_record: { type: DataTypes.DATEONLY },
    machine_id: { type: DataTypes.INTEGER }
}, { tableName: 'MonitoringLogs' });

// Associations
Location.hasMany(PisowifiMachine, { foreignKey: 'location_id' });
PisowifiMachine.belongsTo(Location, { foreignKey: 'location_id' });

Admin.hasMany(PisowifiMachine, { foreignKey: 'admin_id' });
PisowifiMachine.belongsTo(Admin, { foreignKey: 'admin_id' });

PisowifiMachine.hasMany(Transaction, { foreignKey: 'machine_id' });
Transaction.belongsTo(PisowifiMachine, { foreignKey: 'machine_id' });

PisowifiMachine.hasMany(MonitoringLog, { foreignKey: 'machine_id' });
MonitoringLog.belongsTo(PisowifiMachine, { foreignKey: 'machine_id' });

// Sync Database
sequelize.authenticate()
    .then(() => {
        console.log('Database connected...');
        return sequelize.sync({ force: false }); // Sync models to database
    })
    .then(() => console.log('Models synchronized...'))
    .catch(err => console.log('Error: ' + err));

// Routes
const entities = [
    { name: 'admins', model: Admin },
    { name: 'locations', model: Location },
    { name: 'machines', model: PisowifiMachine },
    { name: 'transactions', model: Transaction },
    { name: 'logs', model: MonitoringLog }
];

entities.forEach(({ name, model }) => {
    app.get(`/api/${name}`, async (req, res) => {
        try {
            const items = await model.findAll();
            res.json(items);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    app.post(`/api/${name}`, async (req, res) => {
        try {
            const newItem = await model.create(req.body);
            res.status(201).json(newItem);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // Note: Primary keys vary by model, so generic CRUD needs to know the PK field
    const pk = model.primaryKeyAttributes[0];

    app.put(`/api/${name}/:id`, async (req, res) => {
        try {
            const [updatedRowsCount] = await model.update(req.body, {
                where: { [pk]: req.params.id }
            });
            if (updatedRowsCount > 0) {
                const updatedItem = await model.findByPk(req.params.id);
                res.json(updatedItem);
            } else {
                res.status(404).json({ message: 'Not found or no changes made' });
            }
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    app.delete(`/api/${name}/:id`, async (req, res) => {
        try {
            const deleted = await model.destroy({
                where: { [pk]: req.params.id }
            });
            if (deleted) {
                res.json({ message: 'Deleted successfully' });
            } else {
                res.status(404).json({ message: 'Not found' });
            }
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });
});

app.get('/', (req, res) => res.send('Piso Wifi API is running with MySQL'));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
