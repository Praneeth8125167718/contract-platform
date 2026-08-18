const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Initial sample data
let contracts = [
  { id: 1, name: 'AWS_Vendor_Agreement.pdf', vendor: 'Amazon Web Services', status: 'Pending Legal Approval' },
  { id: 2, name: 'Office_Lease_2026.docx', vendor: 'WeWork Corporate', status: 'Executed & Active' }
];

// Root Health-Check Route (fixes "Cannot GET /")
app.get('/', (req, res) => {
  res.json({ status: 'Online', message: 'Contract Platform API Server is active!' });
});

// GET: Fetch all contracts
app.get('/api/contracts', (req, res) => {
  res.json(contracts);
});

// POST: Add new contract
app.post('/api/contracts', (req, res) => {
  const newContract = {
    id: Date.now(),
    name: req.body.name || 'Untitled.pdf',
    vendor: req.body.vendor || 'Unknown Vendor',
    status: 'Executed & Active'
  };
  contracts.unshift(newContract);
  res.status(201).json(contracts);
});

// DELETE: Remove contract by ID
app.delete('/api/contracts/:id', (req, res) => {
  const targetId = Number(req.params.id);
  contracts = contracts.filter(c => c.id !== targetId);
  res.json(contracts);
});

app.listen(5000, '0.0.0.0', () => {
  console.log('Backend listening on port 5000');
});