package be.hehehe.lapinstance.repository;

import be.hehehe.lapinstance.model.RaidParticipant;

import org.springframework.data.jpa.repository.JpaRepository;

public interface RaidParticipantRepository extends JpaRepository<RaidParticipant, Long> {

    void deleteByCharacterId(long characterId);
}
