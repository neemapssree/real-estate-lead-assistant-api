import mongoose from "mongoose";

const leadSchema = new mongoose.Schema({ 
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    phone: {
        type: String,
        trim: true
    },
    message: {
        type: String,
        trim: true
    },
    source: {
        type: String,
        required: true,
        enum: ["Website", "Facebook", "Instagram", "WhatsApp", "Referral", "Other"]
    },
    propertyType: {
        type: String,
        enum: ["Apartment", "Villa", "Townhouse", "Commercial", "Land", "Other"]
    },
    budget: {
        type: Number,
        min: 0
    },
    status: {
        type: String,
        enum: ["New", "Contacted", "Qualified", "Converted", "Lost"],
        default: "New"
    },
    ai: {
        summary: {
            type: String,
            default: null
        },
        temperature: {
            type: String,
            enum: ["Hot", "Warm", "Cold", null],
            default: null
        },
        processed: {
            type: Boolean,
            default: false
        }
    },    
},
{
    timestamps: true
});

export default mongoose.model("Lead", leadSchema);