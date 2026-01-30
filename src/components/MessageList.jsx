import { useSelector } from "react-redux";

function MessageList() {
  const { activeContactId, messages } = useSelector(
    (state) => state.chat
  );

  const currentMessages = messages[activeContactId] || [];

  return (
    <div className="messages">
      {currentMessages.map((message, index) => (
        <div
          key={index}
          className={`message ${
            message.sender === "me" ? "me" : "other"
          }`}
        >
          {message.text}
        </div>
      ))}
    </div>
  );
}

export default MessageList;