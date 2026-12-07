package be.hehehe.lapinstance.service;

import be.hehehe.lapinstance.controller.ResourceNotFoundException;
import be.hehehe.lapinstance.model.Raid;
import be.hehehe.lapinstance.model.RaidSubscription;
import be.hehehe.lapinstance.model.UserCharacter;
import be.hehehe.lapinstance.repository.RaidParticipantRepository;
import be.hehehe.lapinstance.repository.RaidSubscriptionRepository;
import be.hehehe.lapinstance.repository.UserCharacterRepository;
import be.hehehe.lapinstance.service.discord.DiscordService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.ResponseStatus;

import java.util.Comparator;
import java.util.Date;
import java.util.List;

@Service
@RequiredArgsConstructor
public class UserCharacterService {

    private final UserCharacterRepository userCharacterRepository;
    private final RaidSubscriptionRepository raidSubscriptionRepository;
    private final RaidParticipantRepository raidParticipantRepository;
    private final DiscordService discordService;

    @Transactional
    public UserCharacter saveUserCharacter(UserCharacter character) {
        // the off-spec must be another spec of the same class
        if (character.getOffSpec() != null
                && (character.getOffSpec() == character.getSpec()
                        || character.getOffSpec().getCharacterClass() != character.getSpec().getCharacterClass())) {
            throw new InvalidOffSpecException();
        }

        // allow only one main character: demote the previous main
        if (character.isMain()) {
            List<UserCharacter> userCharacters = userCharacterRepository.findByUserId(character.getUser().getId());
            userCharacters.stream()
                    .filter(c -> c.isMain() && c.getId() != character.getId())
                    .forEach(c -> {
                        c.setMain(false);
                        userCharacterRepository.save(c);
                    });
        }

        return userCharacterRepository.save(character);
    }

    /**
     * Delete a character along with all of its raid subscriptions. If it was the main character, the oldest remaining
     * character of the user becomes the main one.
     */
    @Transactional
    public void deleteUserCharacter(long userId, long characterId) {
        UserCharacter character =
                userCharacterRepository.findById(characterId).orElseThrow(ResourceNotFoundException::new);
        if (character.getUser().getId() != userId) {
            throw new ResourceNotFoundException();
        }

        List<RaidSubscription> subscriptions = raidSubscriptionRepository.findByCharacterId(characterId);
        raidSubscriptionRepository.deleteAll(subscriptions);
        raidParticipantRepository.deleteByCharacterId(characterId);
        userCharacterRepository.delete(character);
        userCharacterRepository.flush();

        if (character.isMain()) {
            userCharacterRepository.findByUserId(userId).stream()
                    .min(Comparator.comparing(UserCharacter::getId))
                    .ifPresent(c -> {
                        c.setMain(true);
                        userCharacterRepository.save(c);
                    });
        }

        // refresh the discord embeds of upcoming raids the character was subscribed to
        Date now = new Date();
        subscriptions.stream()
                .map(RaidSubscription::getRaid)
                .filter(r -> r.getDate().after(now))
                .map(Raid::getId)
                .distinct()
                .forEach(discordService::sendOrUpdateEmbed);
    }

    @ResponseStatus(value = HttpStatus.BAD_REQUEST)
    public static class InvalidOffSpecException extends RuntimeException {
        private static final long serialVersionUID = 1L;
    }
}
