const ExpertModel = require('../models/experts.model');

async function createExpert(req, res){
    try {
        const expert = new ExpertModel(req.body);
        await expert.save();
        res.status(201).json(expert);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

async function getExperts(req, res){
    try {
        const category = req.query.category;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const experts = await ExpertModel.find(category ? { category } : {}).skip(skip).limit(limit);
        res.json(experts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

async function getExpertsSorted(req, res){
    try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const skip = (page - 1) * limit;
            const experts = await ExpertModel.find().sort({ Rating: -1 }).skip(skip).limit(limit);
            res.json(experts);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
}

async function getExpertById(req, res){
        
     try {
        const expert = await ExpertModel.findById(req.params.id);
        if (!expert) return res.status(404).json({ message: 'Expert not found' });
        res.json(expert);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}


module.exports = { createExpert, getExperts, getExpertsSorted, getExpertById };