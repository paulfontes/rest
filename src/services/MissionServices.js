import { BadRequest } from "@bcwdev/auth0provider/lib/Errors.js"
import { dbContext } from "../db/DbContext.js"

class MissionsServices {
    async getMissions() {
        const missions = await dbContext.Missions.find().populate('rat', '-name -picture').populate('location')

        return missions
    }
    async createMission(missionData) {
        const mission = await dbContext.Missions.create(missionData)

        await mission.populate('rat', '-name -picture')
        await mission.populate('location')
        return mission
    }
    async getMissionsByRatId(ratId) {
        const missions = await dbContext.Missions.find({ ratId: ratId })
        return missions
    }
    async getMissionsByLocationId(locationId) {
        const missions = await dbContext.Missions.find({ locationId: locationId }).populate('rat', '-name -picture')



        return missions
    }
    async updateMission(updateData, missionId) {
        const originalMission = await dbContext.Missions.findById(missionId)

        if (originalMission == null) {
            throw new BadRequest('Invalid Mission Id: ${missionId}')
        }

        originalMission.completed = updateData.completed ?? originalMission.completed

        await originalMission.save()
        return originalMission
    }

}
export const missionsServices = new MissionsServices()