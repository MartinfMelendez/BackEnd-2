
import eventsServices from "../services/events.service.js";

class EventsController {
    async createEvent(req, res, next) {
        try {
            const event = req.body
            const newEvent = await eventsServices.createEvent(event)
            res.status(201).json({ "status": "Success", "payload": newEvent })
        } catch (error) {
            next(error)
        }
    }

    async getAllEvents(req, res, next) {
        try {
            const events = await eventsServices.getAll();
            res.status(200).json({ "status": "Success", "payload": events });
        } catch (error) {
            next(error);
        }
    }

    async getByCategory(req, res, next) {
        try {
            const { categoria } = req.query

            const listado = await eventsServices.getByCategory(categoria)

            res.status(200).json({ "status": "Success", "payload": listado })
        } catch (error) {
            next(error)
        }
    }
}

export default new EventsController();