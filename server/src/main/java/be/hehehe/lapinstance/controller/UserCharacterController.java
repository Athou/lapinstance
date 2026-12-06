package be.hehehe.lapinstance.controller;

import be.hehehe.lapinstance.model.UserCharacter;
import be.hehehe.lapinstance.repository.UserCharacterRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("userCharacters")
@RequiredArgsConstructor
public class UserCharacterController {

    private final UserCharacterRepository userCharacterRepository;

    @GetMapping
    public List<UserCharacter> findAllUserCharacters() {
        return userCharacterRepository.findAll();
    }
}
