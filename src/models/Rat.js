import { Schema } from "mongoose";


export const RatSchema = new Schema({
    name: { type: String, maxLength: 50, required: true },
    callsign: { type: String, maxLength: 50, required: true },
    picture: { type: String, maxLength: 50, required: true },
    specialties: [{ type: String }]
},
    {
        toJSON: { virtuals: true }
    })