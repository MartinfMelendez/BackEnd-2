import EventsMongos from "../DAO/mongo/events.mongo.js";

const eventsRepository = new EventsMongos();

export default class EventsRepository {
    async createEvent(event) {
        return await eventsRepository.create(event)
    }
    async getAll() {
        return await eventsRepository.getAll();
    }

    async getByCategory(categoria) {
        return await eventsRepository.getByCategory(categoria)
    }
}