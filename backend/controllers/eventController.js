const EventRegistration = require("../models/EventRegistration");

const registerEvent = async (req, res) => {
    try {
        const registration = await EventRegistration.create(req.body);

        res.status(201).json(registration);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getRegistrations = async (req, res) => {
    try {
        const registrations = await EventRegistration.find();

        res.json(registrations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    registerEvent,
    getRegistrations,
};