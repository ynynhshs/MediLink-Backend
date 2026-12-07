require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../src/config/database');
const Subsystem = require('../src/models/Subsystem');

const BILLING = {
    id: 6,
    name: 'Billing and Payment',
    description: 'Manage hospital billing transactions, payments, and patient charges.',
    status: 'Available',
    url: 'https://medilink-billingv2.onrender.' // <-- Paste your URL here
};

async function update() {
    try {
        await connectDB();
        if (mongoose.connection.name !== 'medilink_lab_dev') throw new Error('Wrong database.');
        if (!process.argv.includes('--apply')) {
            console.log('DRY RUN: Use --apply to save.');
            return;
        }
        await Subsystem.updateOne({ id: BILLING.id }, { $set: { name: BILLING.name, description: BILLING.description, status: BILLING.status, url: BILLING.url } });
        console.log('✅ BILLING SUBSYSTEM UPDATED');
    } catch (err) { console.error(err); }
    finally { await mongoose.disconnect(); }
}
update();