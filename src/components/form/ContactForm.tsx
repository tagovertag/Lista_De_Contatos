// src/components/form/ContactForm.tsx
import React, { useState, useEffect } from "react";
import { Form, Input, Button } from "./ContactForm.styles";
import { useDispatch } from "react-redux";
import { Container} from "./Container.styles"
import { addContact, editContact, Contact } from "../../store/ContactsSlice";
import { v4 as uuidv4 } from "uuid";

interface Props {
  editingContact?: Contact | null;
  setEditingContact?: (c: Contact | null) => void;
}

const ContactForm: React.FC<Props> = ({ editingContact, setEditingContact }) => {
  const [name, setName] = useState(editingContact?.name || "");
  const [email, setEmail] = useState(editingContact?.email || "");
  const [phone, setPhone] = useState(editingContact?.phone || "");
  const dispatch = useDispatch();

  useEffect(() => {
    if (editingContact) {
      setName(editingContact.name);
      setEmail(editingContact.email);
      setPhone(editingContact.phone);
    }
  }, [editingContact]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingContact) {
      dispatch(editContact({ id: editingContact.id, name, email, phone }));
      setEditingContact && setEditingContact(null);
    } else {
      dispatch(addContact({ id: uuidv4(), name, email, phone }));
    }
    setName(""); setEmail(""); setPhone("");
  };

  return (
    <Container> 
    <Form onSubmit={handleSubmit}>
      <Input value={name} onChange={e => setName(e.target.value)} placeholder="Nome completo" required />
      <Input value={email} onChange={e => setEmail(e.target.value)} placeholder="E-mail" required />
      <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Telefone" required />
      <Button type="submit">{editingContact ? "Salvar" : "Adicionar"}</Button>
    </Form>
    </Container>
    
  );
};

export default ContactForm;
