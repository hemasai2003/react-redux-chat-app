import Contacts from "./Contacts";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

function Chat() {
  return (
    <div className="chat-app">
      <Contacts />

      <div className="chat-area">
        <div className="chat-header">Chat</div>
        <MessageList />
        <MessageInput />
      </div>
    </div>
  );
}

export default Chat;