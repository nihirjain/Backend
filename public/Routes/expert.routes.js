const express = require('express');
const { createExpert, getExperts, getExpertsSorted, getExpertById } = require('../Contollers/expert.contoller');

const expertRouter = express.Router();

// Create a new expert
expertRouter.post('/', createExpert);

// Get all experts by category with pagination

expertRouter.get('/' , getExperts);

// Get all experts sorted by rating with pagination

expertRouter.get('/sorted', getExpertsSorted);



// Get an expert by ID
expertRouter.get('/:id', getExpertById);

module.exports = expertRouter;