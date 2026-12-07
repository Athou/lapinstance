package be.hehehe.lapinstance;

import be.hehehe.lapinstance.model.CharacterSpec;
import be.hehehe.lapinstance.model.Raid;
import be.hehehe.lapinstance.model.RaidSubscriptionResponse;
import be.hehehe.lapinstance.service.discord.DiscordEmbedService;
import be.hehehe.lapinstance.service.discord.DiscordEmbedService.SubscriptionModel;
import be.hehehe.lapinstance.service.discord.DiscordEmoteService;
import be.hehehe.lapinstance.service.discord.DiscordEmoteService.DiscordEmote;

import net.dv8tion.jda.api.entities.MessageEmbed;
import net.dv8tion.jda.api.entities.emoji.Emoji;

import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.util.Date;
import java.util.List;

class DiscordEmbedServiceTests {

    // every emote is rendered as ":<name of the requested spec/class/role>:"
    private final DiscordEmoteService emoteService =
            Mockito.mock(
                    DiscordEmoteService.class,
                    invocation -> {
                        String name =
                                invocation.getArguments().length == 0
                                        ? "participants"
                                        : String.valueOf(invocation.getArguments()[0]);
                        return new DiscordEmote() {
                            @Override
                            public Emoji forReaction() {
                                return Emoji.fromUnicode("❔");
                            }

                            @Override
                            public String forMessage() {
                                return ":" + name + ":";
                            }
                        };
                    });

    private final DiscordEmbedService embedService = new DiscordEmbedService(emoteService);

    @Test
    void participantListShowsOffSpecBeforeName() {
        String content =
                buildEmbedContent(
                        new SubscriptionModel(
                                "Dualspec",
                                RaidSubscriptionResponse.PRESENT,
                                CharacterSpec.PRIEST_SHADOW,
                                CharacterSpec.PRIEST_HEAL));

        Assertions.assertTrue(content.contains(":PRIEST_SHADOW::PRIEST_HEAL: Dualspec"), content);
    }

    @Test
    void participantListWithoutOffSpec() {
        String content =
                buildEmbedContent(
                        new SubscriptionModel(
                                "Singlespec", RaidSubscriptionResponse.PRESENT, CharacterSpec.PRIEST_SHADOW, null));

        Assertions.assertTrue(content.contains(":PRIEST_SHADOW: Singlespec"), content);
        Assertions.assertFalse(content.contains(":PRIEST_SHADOW::"), content);
    }

    private String buildEmbedContent(SubscriptionModel subscription) {
        Raid raid = new Raid();
        raid.setName("Raid test");
        raid.setDate(new Date());

        MessageEmbed embed = embedService.buildEmbed(raid, List.of(subscription), "http://localhost/raids/1");
        return embed.getFields().stream()
                .map(MessageEmbed.Field::getValue)
                .reduce("", (a, b) -> a + System.lineSeparator() + b);
    }
}
