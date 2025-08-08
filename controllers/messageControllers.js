const { Message, Chat } = require("../models");

// @description     Create New Message
// @route           POST /api/Message/
// @access          Protected
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

const sendMessage = asyncHandler(async (req, res) => {
  const { content, chatId } = req.body;

  if (!content || !chatId) {
    return res.status(400).json({
      success: false,
      statusCode: 400,
      message: "Invalid data passed into request",
    });
  }

  // Create a new message
  let message = await Message.create({
    sender: req.user._id, // Logged in user id,
    content,
    chat: chatId,
  });

  message = await (
    await message.populate("sender", "name pic")
  ).populate({
    path: "chat",
    select: "chatName isGroupChat users",
    model: "Chat",
    populate: { path: "users", select: "name email pic", model: "User" },
  });

  // Update latest message
  await Chat.findByIdAndUpdate(req.body.chatId, { latestMessage: message });

  return res.status(201).json(message); // Send message we just created now
});

// @description     Get all Messages
// @route           GET /api/Message/:chatId
// @access          Protected
const allMessages = asyncHandler(async (req, res) => {
  const messages = await Message.find({ chat: req.params.chatId })
    .populate("sender", "name pic email")
    .populate("chat");

  res.status(200).json(messages);
});

module.exports = { sendMessage, allMessages, asyncHandler };
