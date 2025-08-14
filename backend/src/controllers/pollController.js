import Poll from "../models/Poll.js";

export const createPoll = async (req, res) => {
  try {
    const { question, options } = req.body;
    if (!question || !Array.isArray(options) || options.length < 2) {
      return res
        .status(400)
        .json({ message: "Question and at least 2 options are required." });
    }

    const trimmed = options
      .map((o) => (typeof o === "string" ? o.trim() : ""))
      .filter(Boolean);

    if (trimmed.length < 2) {
      return res
        .status(400)
        .json({ message: "Provide at least 2 non-empty options." });
    }

    const poll = await Poll.create({
      question: question.trim(),
      options: trimmed.map((t) => ({ text: t })),
    });

    return res.status(201).json(poll);
  } catch (error) {
    console.error(err);
    return res.status(500).json({ message: "Server error." });
  }
};

export const getPolls = async (_req, res) => {
  try {
    const polls = await Poll.find()
      .sort({ createdAt: -1 })
      .select("question options createdAt");
  } catch (error) {
    return res.status(500).json({ message: "Server error." });
  }
};

export const getPollById = async (req, res) => {
  try {
    const poll = await Poll.findById(req.params.id);
    if (!poll) return res.status(404).json({ message: "Poll not found." });
    return res.json(poll);
  } catch (error) {
    return res.status(400).json({ message: "Invalid poll id." });
  }
};

export const vote = async (req, res) => {
  try {
    const { optionId } = req.body;
    if (!optionId)
      return res.status(400).json({ message: "optionId is required." });

    const pollId = req.params.id;
    const result = await Poll.updateOne(
      { _id: pollId, "options._id": optionId },
      { $inc: { "options.$.votes": 1 } }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Poll/option not found." });
    }

    const updated = await Poll.findById(pollId);
    return res.json(updated);
  } catch (error) {
    console.error(err);
    return res.status(400).json({ message: "Invalid poll or option id." });
  }
};
