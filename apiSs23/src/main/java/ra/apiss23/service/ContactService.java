package ra.apiss23.service;


import ra.apiss23.dto.ContactDTO;
import ra.apiss23.entity.Contact;

import java.util.List;

public interface ContactService {
    Contact createContact(ContactDTO dto);
    List<Contact> getAllContacts();
    List<Contact> getBlockedContacts();
    Contact getContactById(Long id);
    Contact updateContact(Long id, ContactDTO dto);
    Contact toggleBlock(Long id);
    void deleteContact(Long id);
}
