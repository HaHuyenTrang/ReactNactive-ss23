package ra.apiss23.service;


import ra.apiss23.dto.ContactDTO;
import ra.apiss23.entity.Contact;
import ra.apiss23.repository.ContactRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ContactServiceImpl implements ContactService {

    private final ContactRepository contactRepository;

    @Override
    public Contact createContact(ContactDTO dto) {
        if (contactRepository.existsByPhone(dto.getPhone())) {
            throw new IllegalArgumentException("Phone number already exists");
        }

        Contact contact = Contact.builder()
                .name(dto.getName())
                .phone(dto.getPhone())
                .tag(dto.getTag())
                .isBlocked(false)
                .build();

        return contactRepository.save(contact);
    }

    @Override
    public List<Contact> getAllContacts() {
        return contactRepository.findAll();
    }

    @Override
    public List<Contact> getBlockedContacts() {
        return contactRepository.findByIsBlockedTrue();
    }

    @Override
    public Contact getContactById(Long id) {
        return contactRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Contact not found"));
    }

    @Override
    public Contact updateContact(Long id, ContactDTO dto) {
        Contact existing = getContactById(id);

        existing.setName(dto.getName());
        existing.setPhone(dto.getPhone());
        existing.setTag(dto.getTag());

        return contactRepository.save(existing);
    }

    @Override
    public Contact toggleBlock(Long id) {
        Contact contact = getContactById(id);
        contact.setBlocked(!contact.isBlocked());
        return contactRepository.save(contact);
    }

    @Override
    public void deleteContact(Long id) {
        Contact contact = getContactById(id);
        contactRepository.delete(contact);
    }
}

