import { missionsServices } from "../services/MissionServices.js";
import { ratService } from "../services/RatsService.js";
import BaseController from "../utils/BaseController.js";


export class RatsController extends BaseController {
    constructor() {
        super('api/rats')
        this.router
            .get('', this.getRats)
            .get('/:ratId/missions', this.getMissionsByRatId)
    }

    async getRats(request, response, next) {
        try {
            const gotRats = await ratService.getRats()
            response.send(gotRats)
        } catch (error) {
            next(error)
        }

    }
    async getMissionsByRatId(request, response, next) {
        try {
            const ratId = request.params.ratId
            const missions = await missionsServices.getMissionsByRatId(ratId)
            response.send(missions)
        } catch (error) {
            next(error)
        }
    }
}