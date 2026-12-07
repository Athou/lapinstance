package be.hehehe.lapinstance.service;

import be.hehehe.lapinstance.model.UserCharacter;
import be.hehehe.lapinstance.repository.UserCharacterRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.ResponseStatus;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserCharacterService {

    private final UserCharacterRepository userCharacterRepository;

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

    @ResponseStatus(value = HttpStatus.BAD_REQUEST)
    public static class InvalidOffSpecException extends RuntimeException {
        private static final long serialVersionUID = 1L;
    }
}
