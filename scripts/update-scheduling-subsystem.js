require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../src/config/database');
const Subsystem = require('../src/models/Subsystem');

const EXPECTED_DATABASE = 'medilink_lab_dev';

const SCHEDULING = {
    id: 3,
    name: 'Clinical Laboratory Appointment and Scheduling System', // Updated Title
    status: 'Available',
    url: 'https://medilink-scheduling.onrender.com' // <-- PASTE YOUR RENDER URL HERE
};

async function update() {
    try {
        await connectDB();
        if (mongoose.connection.name !== EXPECTED_DATABASE) throw new Error('Wrong database.');

        const current = await Subsystem.findOne({ id: SCHEDULING.id }).lean();
        if (!current) throw new Error('Record not found.');

        console.log('Current:', current);

        if (!process.argv.includes('--apply')) {
            console.log('\nDRY RUN: Use --apply to save.');
            return;
        }

        await Subsystem.updateOne(
            { id: SCHEDULING.id }, 
            { $set: { name: SCHEDULING.name, status: SCHEDULING.status, url: SCHEDULING.url } }
        );
        console.log('✅ SCHEDULING SUBSYSTEM UPDATED');
    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}
update();