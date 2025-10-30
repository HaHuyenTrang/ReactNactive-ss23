package ra.apiss23.repository;

import ra.apiss23.entity.Contact;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ContactRepository extends JpaRepository<Contact, Long> {
    List<Contact> findByIsBlockedTrue();
    boolean existsByPhone(String phone);
}
