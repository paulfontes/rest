import { dbContext } from "../db/DbContext.js"

class LocationServices {
    async getLocations() {
        const locations = dbContext.Locations.find()
        return locations
    }

}

export const locationServices = new LocationServices()