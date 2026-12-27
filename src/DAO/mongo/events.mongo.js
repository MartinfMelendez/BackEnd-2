import ManagerMongo from "./manager.mongo.js";
import EventsModel from '../models/events.model.js'

class EventsMongo extends ManagerMongo {
    constructor() {
        super(EventsModel);
    }
    async getByCategory(categoria) {
        return await this.model.find({ categoria: categoria }).collation({ locale: "es", strength: 1 }).lean();
    }
}
export default EventsMongo