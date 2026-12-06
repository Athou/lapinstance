package be.hehehe.lapinstance;

import be.hehehe.lapinstance.service.discord.DiscordService;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

@SpringBootTest(properties = "jda.discord.token=test-token")
@AutoConfigureMockMvc
class SecurityConfigurationTests {

    @Autowired private MockMvc mockMvc;

    @MockitoBean private DiscordService discordService;

    @Test
    void unauthenticatedPageRequestRedirectsToDiscordLogin() throws Exception {
        mockMvc.perform(MockMvcRequestBuilders.get("/"))
                .andExpect(MockMvcResultMatchers.status().isFound())
                .andExpect(MockMvcResultMatchers.redirectedUrl("/oauth2/authorization/discord"));
    }

    @Test
    void unauthenticatedBrowserPageRequestRedirectsToDiscordLogin() throws Exception {
        mockMvc.perform(MockMvcRequestBuilders.get("/").accept(MediaType.TEXT_HTML))
                .andExpect(MockMvcResultMatchers.status().isFound())
                .andExpect(MockMvcResultMatchers.redirectedUrl("/oauth2/authorization/discord"));
    }

    @Test
    void unauthenticatedApiRequestReturnsUnauthorized() throws Exception {
        mockMvc.perform(MockMvcRequestBuilders.get("/session/user").header("X-Requested-With", "XMLHttpRequest"))
                .andExpect(MockMvcResultMatchers.status().isUnauthorized());
    }
}
