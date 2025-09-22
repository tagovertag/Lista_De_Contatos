import React, { useState } from "react";
import ContactForm from "./components/form/ContactForm";
import ContactList from "./components/list/ContactList";

import { Contact } from "./store/ContactsSlice";
import GlobalStyle from "./globalStyles";
import { Container } from "./components/form/Container.styles";

const App: React.FC = () => {
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  return (
    <>
      <GlobalStyle />
      <Container>
        <h1>Lista de Contatos</h1>
      </Container>
      <ContactForm
        editingContact={editingContact}
        setEditingContact={setEditingContact}
      />
      <ContactList setEditingContact={setEditingContact} />
    </>
  );
};

export default App;
