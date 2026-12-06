package be.hehehe.lapinstance.repository;

import be.hehehe.lapinstance.model.UserCharacter;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserCharacterRepository extends JpaRepository<UserCharacter, Long> {

    List<UserCharacter> findByUserId(long userId);
}
