import { useDispatch, useSelector } from "react-redux";
import { selectContact } from "../features/chat/chatSlice";

function Contacts() {
  const dispatch = useDispatch();
  const { contacts, activeContactId } = useSelector(
    (state) => state.chat
  );

  return (
    <div className="sidebar">
      <h3>Chats</h3>

      {contacts.map((contact) => (
        <div
          key={contact.id}
          className={`contact ${
            contact.id === activeContactId ? "active" : ""
          }`}
          onClick={() => dispatch(selectContact(contact.id))}
        >
          <div className="contact-name">{contact.name}</div>
          <div className="contact-number">{contact.number}</div>
        </div>
      ))}
    </div>
  );
}

export default Contacts;