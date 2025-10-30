package ra.apiss23.controller;

import ra.apiss23.dto.ContactDTO;
import ra.apiss23.entity.Contact;
import ra.apiss23.service.ContactService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/contacts")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ContactController {

    private final ContactService contactService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Contact create(@Valid @RequestBody ContactDTO dto) {
        return contactService.createContact(dto);
    }

    @GetMapping
    public List<Contact> getAll() {
        return contactService.getAllContacts();
    }

    @GetMapping("/blocked")
    public List<Contact> getBlocked() {
        return contactService.getBlockedContacts();
    }

    @GetMapping("/{id}")
    public Contact getById(@PathVariable Long id) {
        return contactService.getContactById(id);
    }

    @PutMapping("/{id}")
    public Contact update(@PathVariable Long id, @Valid @RequestBody ContactDTO dto) {
        return contactService.updateContact(id, dto);
    }

    @PatchMapping("/{id}/toggle-block")
    public Contact toggleBlock(@PathVariable Long id) {
        return contactService.toggleBlock(id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        contactService.deleteContact(id);
    }
}
