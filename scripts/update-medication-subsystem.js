require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../src/config/database');
const Subsystem = require('../src/models/Subsystem');

const EXPECTED_DATABASE = 'medilink_lab_dev';

const MEDICATION = {
    id: 3, // Subsystem 3
    name: 'Hospital Patient Medication Administration and Tracking System',
    status: 'Available',
    url: 'https://hospital-medication.onrender.com' // <-- PASTE YOUR LIVE MEDICATION APP URL HERE
};

async function update() {
    try {
        await connectDB();
        if (mongoose.connection.name !== EXPECTED_DATABASE) throw new Error('Wrong database.');

        const current = await Subsystem.findOne({ id: MEDICATION.id }).lean();
        if (!current) throw new Error('Record not found.');

        console.log('Current:', current);

        if (!process.argv.includes('--apply')) {
            console.log('\nDRY RUN: Use --apply to save.');
            return;
        }

                await Subsystem.updateOne(
            { id: MEDICATION.id }, 
            { $set: { 
                name: MEDICATION.name, 
                description: MEDICATION.description, 
                status: MEDICATION.status, 
                url: MEDICATION.url 
            } }
        );
        console.log('✅ SUBSYSTEM 3 REPLACED WITH MEDICATION SYSTEM');
    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}
update();