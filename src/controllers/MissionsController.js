import { missionsServices } from "../services/MissionServices.js";
import BaseController from "../utils/BaseController.js";

export class MissionsController extends BaseController {
    constructor() {
        super('api/missions')
        this.router
            .get('', this.getMissions)
            .put('/:missionId', this.updateMission)
            .post('', this.createMission)

    }
    async getMissions(request, response, next) {
        try {
            const missions = await missionsServices.getMissions()
            response.send(missions)
        } catch (error) {
            next(error)
        }
    }

    async createMission(request, response, next) {
        const missionData = request.body
        const createdMission = await missionsServices.createMission(missionData)
        response.send(createdMission)
    }

    async updateMission(request, response, next) {
        const missionId = request.params.missionId
        const updateData = request.body
        const updatedMission = await missionsServices.updateMission(updateData, missionId)
        response.send(updatedMission)
    }
}