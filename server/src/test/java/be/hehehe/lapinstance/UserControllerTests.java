package be.hehehe.lapinstance;

import org.hamcrest.Matchers;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@AutoConfigureMockMvc
// admins can save characters of any user
@WithMockUser(authorities = "ADMIN")
// roll back saved characters after each test
@Transactional
class UserControllerTests {

    @Autowired private MockMvc mockMvc;

    @Test
    void saveCharacterWithOffSpec() throws Exception {
        saveCharacter(
                        "{\"name\": \"Dualspec\", \"spec\": \"PRIEST_SHADOW\", \"offSpec\": \"PRIEST_HEAL\", \"main\": false}")
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.spec").value("PRIEST_SHADOW"))
                .andExpect(MockMvcResultMatchers.jsonPath("$.offSpec").value("PRIEST_HEAL"));
    }

    @Test
    void saveCharacterWithoutOffSpec() throws Exception {
        saveCharacter("{\"name\": \"Singlespec\", \"spec\": \"PRIEST_SHADOW\", \"main\": false}")
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.offSpec").doesNotExist());
    }

    @Test
    void saveCharacterWithOffSpecOfAnotherClassIsRejected() throws Exception {
        saveCharacter(
                        "{\"name\": \"Dualspec\", \"spec\": \"PRIEST_SHADOW\", \"offSpec\": \"DRUID_RESTO\", \"main\": false}")
                .andExpect(MockMvcResultMatchers.status().isBadRequest());
    }

    @Test
    void saveCharacterWithOffSpecEqualToSpecIsRejected() throws Exception {
        saveCharacter(
                        "{\"name\": \"Dualspec\", \"spec\": \"PRIEST_SHADOW\", \"offSpec\": \"PRIEST_SHADOW\", \"main\": false}")
                .andExpect(MockMvcResultMatchers.status().isBadRequest());
    }

    @Test
    void deleteCharacterAlsoDeletesItsSubscriptions() throws Exception {
        // Albin (9) of user 4 is subscribed to raid 1
        mockMvc.perform(MockMvcRequestBuilders.delete("/users/4/characters/9"))
                .andExpect(MockMvcResultMatchers.status().isOk());

        mockMvc.perform(MockMvcRequestBuilders.get("/users/4/characters"))
                .andExpect(MockMvcResultMatchers.jsonPath("$[*].id").value(Matchers.not(Matchers.hasItem(9))));
        mockMvc.perform(MockMvcRequestBuilders.get("/users/4/subscriptions"))
                .andExpect(MockMvcResultMatchers.jsonPath("$").isEmpty());
    }

    @Test
    void deleteMainCharacterPromotesRemainingCharacter() throws Exception {
        // Harmen (7) is the main of user 4, Albin (9) is the other character
        mockMvc.perform(MockMvcRequestBuilders.delete("/users/4/characters/7"))
                .andExpect(MockMvcResultMatchers.status().isOk());

        mockMvc.perform(MockMvcRequestBuilders.get("/users/4/characters"))
                .andExpect(MockMvcResultMatchers.jsonPath("$.length()").value(1))
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(9))
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].main").value(true));
    }

    @Test
    void deleteCharacterOfAnotherUserIsNotFound() throws Exception {
        mockMvc.perform(MockMvcRequestBuilders.delete("/users/1/characters/9"))
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }

    @Test
    @WithMockUser(authorities = "USER")
    void deleteCharacterRequiresAdmin() throws Exception {
        mockMvc.perform(MockMvcRequestBuilders.delete("/users/4/characters/9"))
                .andExpect(MockMvcResultMatchers.status().isForbidden());
    }

    private ResultActions saveCharacter(String json) throws Exception {
        return mockMvc.perform(
                MockMvcRequestBuilders.post("/users/18/characters")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json));
    }
}
