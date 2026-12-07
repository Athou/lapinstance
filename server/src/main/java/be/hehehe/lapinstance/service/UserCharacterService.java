package be.hehehe.lapinstance.service;

import be.hehehe.lapinstance.model.UserCharacter;
import be.hehehe.lapinstance.repository.UserCharacterRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserCharacterService {

    private final UserCharacterRepository userCharacterRepository;

    @Transactional
    public UserCharacter saveUserCharacter(UserCharacter character) {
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
}
