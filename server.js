const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Storage Paths
const DATA_FILE = path.join(__dirname, 'data', 'inspections.json');

// Ensure data directory exists
if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'));
}

// Load inspections from file
function loadInspections() {
    try {
        if (fs.existsSync(DATA_FILE)) {
            const data = fs.readFileSync(DATA_FILE, 'utf8');
            return JSON.parse(data);
        }
    } catch (err) {
        console.error('Error loading inspections:', err);
    }
    return [];
}

// Save inspections to file
function saveInspections(data) {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    } catch (err) {
        console.error('Error saving inspections:', err);
    }
}

// Mock Data
let equipmentData = [
  { id: 'EQ-8842', name: 'Forklift XL-200', status: 'PASSED', lastInspected: 'Oct 12', location: 'Loading Dock B', image: 'https://images.unsplash.com/photo-1581452927339-ffddbe93f54d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 'EQ-9211', name: 'Gantry Crane G3', status: 'MAINTENANCE DUE', lastInspected: 'Sep 28', location: 'Assembly Line 24', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 'EQ-4429', name: 'Hydraulic Press HP-50', status: 'CRITICAL ALERT', lastInspected: 'Oct 14', location: 'Sector C North', image: 'https://images.unsplash.com/photo-1565439386851-fcd54179e8de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 'EQ-2218', name: 'Modular Conveyor C-1', status: 'PASSED', lastInspected: 'Oct 25', location: 'Packaging Unit 1', image: 'https://images.unsplash.com/photo-1610484826967-09c5720778c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
];

// Initialize inspections
let inspections = loadInspections();

// API Endpoints
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    // Mock authentication
    if (email && password) {
        res.json({ success: true, message: 'Login successful' });
    } else {
        res.status(400).json({ success: false, message: 'Invalid credentials' });
    }
});

app.get('/api/equipment', (req, res) => {
    res.json(equipmentData);
});

app.get('/api/inspections', (req, res) => {
    res.json(inspections);
});

app.post('/api/inspection', (req, res) => {
    const { equipmentId, equipmentName, conditionOk, safetyCheck, remarks, imageBase64 } = req.body;
    
    const now = new Date();
    const newInspection = {
        id: 'INSP-' + Math.floor(now.getTime() / 1000).toString().slice(-6),
        equipmentId: equipmentId || 'UNKNOWN',
        equipmentName: equipmentName || 'N/A',
        conditionOk,
        safetyCheck,
        remarks: remarks || '',
        imageBase64,
        timestamp: now.toISOString(),
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString()
    };
    
    inspections.unshift(newInspection); // Add to beginning
    saveInspections(inspections);
    
    console.log('Saved new inspection:', newInspection.id);
    
    res.json({ success: true, message: 'Inspection saved successfully', data: newInspection });
});

// Catch-all route for SPA - should be the LAST route
app.get(/^(.*)$/, (req, res, next) => {
    // If it's an API request that didn't match anything above, return 404 JSON
    if (req.path.startsWith('/api/')) {
        return res.status(404).json({ success: false, message: 'API endpoint not found' });
    }
    // Otherwise, serve index.html for frontend routing
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
