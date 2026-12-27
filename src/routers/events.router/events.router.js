import { Router } from "express";
import eventsController from "../../controllers/events.controller.js";


const eventsRouter = Router()

eventsRouter.get('/search', eventsController.getByCategory)
eventsRouter.get('/', eventsController.getAllEvents)
eventsRouter.post('/', eventsController.createEvent)


export default eventsRouter