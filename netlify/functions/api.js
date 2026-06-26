const { PrismaClient } = require('@prisma/client');
const serverless = require('serverless-http');
const express = require('express');
const cors = require('cors');

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

// Fetch active live listings
app.get('/api/properties', async (req, res) => {
  try {
    const properties = await prisma.property.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ error: "Failed to pull registry properties." });
  }
});

// Transmit lead form submission
app.post('/api/leads', async (req, res) => {
  const { name, phone, propertyId, message } = req.body;
  if (!name || !phone) {
    return res.status(400).json({ error: "Missing identity credentials." });
  }
  try {
    const lead = await prisma.lead.create({
      data: { name, phone, propertyId, message }
    });
    res.status(201).json({ success: true, data: lead });
  } catch (error) {
    res.status(500).json({ error: "Lead processing failed transaction logs." });
  }
});

// Seed data route
app.post('/api/seed', async (req, res) => {
  try {
    await prisma.property.deleteMany();
    const initialData = [
      { title: "Luxury 3BHK Apartment", type: "Apartment", price: "1.2 Cr", location: "M3M", size: "3 BHK", isFeatured: true },
      { title: "Premium Residential Plot", type: "Plot", price: "Price on Request", location: "Sector 24", size: "250 Gaj", isFeatured: true },
      { title: "Premium Residential Plot", type: "Plot", price: "Price on Request", location: "Sector 24", size: "165 Gaj", isFeatured: true },
      { title: "Premium Residential Plot", type: "Plot", price: "Price on Request", location: "Sector 24", size: "120 Gaj", isFeatured: true },
      { title: "Premium Residential Plot", type: "Plot", price: "Price on Request", location: "Sector 24", size: "8 Marla", isFeatured: true },
    ];
    await prisma.property.createMany({ data: initialData });
    res.json({ message: "Om Bapu database layouts updated successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports.handler = serverless(app);
