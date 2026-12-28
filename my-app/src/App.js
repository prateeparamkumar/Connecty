import { useState, useEffect } from 'react';
import './App.css';

import Header from './components/Header';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';

import {
  getContacts,
  addContact as addContactAPI,
  updateContact as updateContactAPI,
  deleteContact as deleteContactAPI
} from './services/contactservice';

function App() {
  const [contacts, setContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');


  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await getContacts();
      setContacts(response.data);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    }
  };

  
  const addContact = async (newContact) => {
    try {
      await addContactAPI(newContact);
      fetchContacts();
    } catch (error) {
      console.error('Error adding contact:', error);
    }
  };

  
  const deleteContact = async (id) => {
    try {
      await deleteContactAPI(id);
      fetchContacts();
    } catch (error) {
      console.error('Error deleting contact:', error);
    }
  };

  
  const editContact = (contact) => {
    setEditingContact(contact);
  };

  
  const updateContact = async (updatedContact) => {
    try {
      await updateContactAPI(updatedContact._id, updatedContact);
      setEditingContact(null);
      fetchContacts();
    } catch (error) {
      console.error('Error updating contact:', error);
    }
  };

  const handleSearch = () => {
    setAppliedSearch(searchTerm);
    document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredContacts = contacts.filter((contact) =>
  contact.name.toLowerCase().includes(appliedSearch.toLowerCase()) ||
  contact.email.toLowerCase().includes(appliedSearch.toLowerCase()) ||
  contact.phone.includes(appliedSearch)
);

  return (
    <div className="app">
      <Header />

      <main className="main-container">
        <div className="welcome-section">
          <h1>Manage Your Contacts</h1>
          <p>Keep all your important contacts in one place.</p>
        </div>
        <div className="search-container">
  <input
    type="text"
    placeholder="Search by name, email or phone..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

  <button
  type="button"
  onClick={handleSearch}
>
  Search
</button>
</div>

        <ContactForm
          onAddContact={addContact}
          editingContact={editingContact}
          onUpdateContact={updateContact}
        />

        <ContactList
          contacts={filteredContacts}
          onDeleteContact={deleteContact}
          onEditContact={editContact}
        />
      </main>
    </div>
  );
}


export default App;