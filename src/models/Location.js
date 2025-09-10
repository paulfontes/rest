import { Schema } from "mongoose";

export const LocationSchema = new Schema({
    country: { type: String, required: true, maxLength: 60 },
    area: { type: String, required: true, maxLength: 60 },
    labels: [{ type: String }]
},
    {
        toJSON: { virtuals: true }
    }
)