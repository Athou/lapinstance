package be.hehehe.lapinstance.repository;

import be.hehehe.lapinstance.model.User;

import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {

    User findByDiscordId(String discordId);
}
