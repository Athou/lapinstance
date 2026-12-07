package be.hehehe.lapinstance.repository;

import be.hehehe.lapinstance.model.RaidSubscription;

import jakarta.transaction.Transactional;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RaidSubscriptionRepository extends JpaRepository<RaidSubscription, Long> {

    List<RaidSubscription> findByRaidId(long raidId);

    List<RaidSubscription> findByUserId(long userId);

    List<RaidSubscription> findByCharacterId(long characterId);

    Optional<RaidSubscription> findByRaidIdAndUserId(long raidId, long userId);

    @Transactional
    void deleteByRaidId(Long raidId);
}
