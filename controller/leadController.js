import Lead from "../model/leadModel.js";

export const createLead = async (req, res) => {
    try {
        // console.log("POST request received");
        // console.log("Request body:", req.body);

        const leadData = new Lead(req.body);

        console.log("Lead object created:", leadData);

        const savedLead = await leadData.save();

        //console.log("Lead saved:", savedLead);

        res.status(201).json({
            message: "Lead created successfully",
            lead: savedLead
        });

    } catch (error) {
        console.log("ERROR:", error);

        res.status(500).json({
            message: "Error creating lead",
            error: error.message
        });
    }
};

export const fetchAll = async(req, res) => {
    try {
        const leads = await Lead.find();
        res.status(200).json({
            message: "Leads fetched successfully",
            leads
        });

    } catch(error) {
        res.status(500).json({error: error.message});
    }
}

export const fetchLead = async(req, res) => {
    try {
        const lead = await Lead.findById(req.params.id);
        if(lead) {
            res.status(200).json(lead);
        }
        else {
            res.status(404).json({message: "Lead not found"});
        }
    }
    catch(error) {
        res.status(500).json({error: error.message});
    }
}

export const deleteLead = async(req, res) => {
    try {
        const lead = await Lead.findByIdAndDelete(req.params.id);
        if(lead) {
            res.status(200).json({message: "Lead deleted successfully"});
        }
        else {
            res.status(404).json({message: "Lead not found"});
        }
    }
    catch(error) {
        res.status(500).json({error: error.message});
    }
}  

export const updateLead = async(req, res) => {
    try {
        const updatedLead = await Lead.findByIdAndUpdate(
            req.params.id,
            req.body,
            { 
                new: true,
                runValidators: true
            }
        );

        if(!updatedLead) {
            return res.status(404).json({
                message: "Lead not founf"
            });
        }
        return res.status(200).json({
            message: "Lead updated successfully",
            lead: updatedLead
        });
    }
    catch(error) {
        res.status(500).json({
            message: "Error updating lead",
            error: error.message
        });
    }
}