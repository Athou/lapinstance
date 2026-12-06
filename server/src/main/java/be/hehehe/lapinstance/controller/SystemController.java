package be.hehehe.lapinstance.controller;

import be.hehehe.lapinstance.UserRole;
import be.hehehe.lapinstance.service.discord.DiscordService;

import lombok.RequiredArgsConstructor;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("system")
@RequiredArgsConstructor
public class SystemController {

    private final DiscordService discordService;

    @PostMapping("reconnect")
    @PreAuthorize(UserRole.PreAuthorizeStrings.ADMIN)
    public void reconnect() {
        discordService.reconnect();
    }
}
