// controllers/queryController.js
import '../model/connection.js';
import querySchemaModel from '../model/query.model.js';

// 👉 Add new query (speech → text)
export const addQuery = async (req, res) => {
  try {
    const { userId, queryText } = req.body;

    if (!userId || !queryText) {
      return res.status(400).json({ success: false, message: "userId and queryText are required" });
    }

    const newQuery = new querySchemaModel({
      userId,
      queryText
    });

    await newQuery.save();

    res.status(201).json({
      success: true,
      message: "Query saved successfully",
      query: newQuery
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// 👉 Reply to a query
export const replyQuery = async (req, res) => {
  try {
    const { queryId, response } = req.body;

    if (!queryId || !response) {
      return res.status(400).json({ success: false, message: "queryId and response are required" });
    }

    const query = await querySchemaModel.findById(queryId);
    if (!query) return res.status(404).json({ success: false, message: "Query not found" });

    query.response = response;
    query.status = "answered";
    await query.save();

    res.status(200).json({
      success: true,
      message: "Reply sent successfully",
      query
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// 👉 Get all queries of a user
export const getUserQueries = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) return res.status(400).json({ success: false, message: "userId is required" });

    const queries = await querySchemaModel.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({ success: true, queries });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
