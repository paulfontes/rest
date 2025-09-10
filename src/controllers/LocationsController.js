import { locationServices } from "../services/LocationServices.js";
import { missionsServices } from "../services/MissionServices.js";
import BaseController from "../utils/BaseController.js";

export class LocationsController extends BaseController {
    constructor() {
        super('api/locations')
        this.router
            .get('', this.getLocations)
            .get('/:locationId/missions', this.missionsByLocationId)
    }

    async getLocations(request, response, next) {
        try {
            const locations = await locationServices.getLocations()
            response.send(locations)
        } catch (error) {
            next(error)
        }
    }
    async missionsByLocationId(request, response, next) {
        try {
            const locationId = request.params.locationId
            const gettingLocation = await missionsServices.getMissionsByLocationId(locationId)
            response.send(gettingLocation)
        } catch (error) {
            next(error)
        }
    }
}