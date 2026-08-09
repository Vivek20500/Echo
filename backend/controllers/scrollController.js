import Talk from "../models/Talk.js";

const scrollController = async (req, res) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = 7;

    const talks = await Talk.find()
        .sort({ time: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit);

    res.json({
        talks,
        hasMore: talks.length === limit
    });
};

export default scrollController;