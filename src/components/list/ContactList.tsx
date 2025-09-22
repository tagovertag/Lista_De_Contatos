// src/components/list/ContactList.tsx
import React from "react";
import { List, ListItem, Info, Actions, Button } from "./ContactList.styles";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../store/Store";
import { removeContact, Contact } from "../../store/ContactsSlice";

interface Props {
  setEditingContact: (c: Contact | null) => void;
}

const ContactList: React.FC<Props> = ({ setEditingContact }) => {
  const contacts = useSelector((s: RootState) => s.contacts.contacts);
  const dispatch = useDispatch();

  return (
    <List>
      {contacts.map(c => (
        <ListItem key={c.id}>
          <Info>
            <strong>{c.name}</strong>
            <span>{c.email}</span>
            <span>{c.phone}</span>
          </Info>
          <Actions>
            <Button className="edit" onClick={() => setEditingContact(c)}>Editar</Button>
            <Button className="delete" onClick={() => dispatch(removeContact(c.id))}>Remover</Button>
          </Actions>
        </ListItem>
      ))}
    </List>
  );
};

export default ContactList;
