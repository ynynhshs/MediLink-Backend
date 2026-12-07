require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../src/config/database');
const Subsystem = require('../src/models/Subsystem');

const subsystemsData = [
    { id: 1, name: 'Patient Registration and Admission Management', description: 'Register patients and manage their hospital admission information.', category: 'Patient Services', status: 'Available', url: 'https://mediadmit.onrender.com' },
    { id: 2, name: 'Medical Records and Clinical Services', description: 'Access and manage patient medical records and clinical information.', category: 'Clinical Services', status: 'Available', url: 'https://medrecords-his.onrender.com' },
    { id: 3, name: 'Clinical Laboratory Appointment and Scheduling System', description: 'Organize patient appointments and hospital schedules.', category: 'Hospital Services', status: 'Available', url: 'https://medilink-scheduling.onrender.com' },
    { id: 4, name: 'Laboratory Request and Results Management', description: 'Manage laboratory requests, specimens, test processing, and results.', category: 'Diagnostic Services', status: 'Available', url: 'https://hospital-laboratory.onrender.com/pages/login.html' },
    { id: 5, name: 'Pharmacy and Medical Inventory', description: 'Manage pharmacy operations, medicines, and medical inventory.', category: 'Hospital Services', status: 'Available', url: 'https://hospital-pharmacy-3jbg.onrender.com' },
    { id: 6, name: 'Billing and Payment', description: 'Manage hospital billing transactions, payments, and patient charges.', category: 'Financial Services', status: 'Available', url: 'https://medilink-billing.onrender.com' },
    { id: 7, name: 'Hospital Administration, HR, and Reporting', description: 'Manage hospital personnel, administration, and reports.', category: 'Administration', status: 'Available', url: 'https://hospital-admin-jnzr.onrender.com' },
    { id: 8, name: 'Bed Allocation and Inpatient Ward Management', description: 'Monitor bed availability and manage inpatient ward assignments.', category: 'Inpatient Services', status: 'Available', url: 'https://bed-allocation.onrender.com' },
    { id: 9, name: 'Operating Room and Surgical Scheduling', description: 'Organize operating room assignments and surgical schedules.', category: 'Surgical Services', status: 'Coming Soon', url: null }
];

async function restore() {
    try {
        await connectDB();
        console.log('Connected to:', mongoose.connection.name);

        // 1. Clear any ghost data
        await Subsystem.deleteMany({});
        console.log('🧹 Cleared empty collections.');

        // 2. Insert the 9 subsystems
        await Subsystem.insertMany(subsystemsData);
        console.log('✅ Successfully restored all 9 subsystems with Live URLs!');
        
    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

restore();