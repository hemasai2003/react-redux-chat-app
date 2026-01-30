import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { sendMessage } from "../features/chat/chatSlice";

function MessageInput() {
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();
  const activeContactId = useSelector(
    (state) => state.chat.activeContactId
  );

  const sendHandler = () => {
    if (!message.trim()) {
      return;
    }

    dispatch(
      sendMessage({
        contactId: activeContactId,
        message: {
          sender: "me",
          text: message,
        },
      })
    );

    setMessage("");
  };

  return (
    <div className="message-input">
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message"
      />
      <button onClick={sendHandler}>Send</button>
    </div>
  );
}

export default MessageInput;