const mongoose = require('mongoose');
const Subsystem = require('../src/models/Subsystem');

// Make sure this is your LOCAL database, not Atlas
const MONGODB_URI = 'mongodb://127.0.0.1:27017/medilink_lab_dev';

// REPLACE THESE WITH YOUR CLASSMATES' ACTUAL IPv4 ADDRESSES AND PORTS
const urls = {
  1: 'http://192.168.1.51:3001',                 // Admissions
  2: 'http://192.168.1.52:3002',                 // Medical Records
  3: 'http://192.168.1.53:3003',                 // Medication
  4: 'http://192.168.3.246:3004/pages/login.html',// Laboratory
  5: 'http://192.168.1.55:3005',                 // Pharmacy
  6: 'http://192.168.1.56:3006',                 // Billing
  7: 'http://192.168.1.57:3007',                 // HR
  8: 'http://192.168.1.58:3008',                 // Bed Allocation
  9: 'http://192.168.1.59:3009'                  // OR Scheduling
};

async function update() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to local database...');

    for (const [id, url] of Object.entries(urls)) {
      await Subsystem.updateOne({ id: Number(id) }, { $set: { url } });
      console.log(`✅ Subsystem ${id} -> ${url}`);
    }

    console.log('All URLs updated successfully!');
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

update();