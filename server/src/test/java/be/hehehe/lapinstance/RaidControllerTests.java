package be.hehehe.lapinstance;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

@SpringBootTest
@AutoConfigureMockMvc
// saving raids requires the admin role
@WithMockUser(authorities = "ADMIN")
class RaidControllerTests {

    @Autowired private MockMvc mockMvc;

    @Test
    void seededRaidHasName() throws Exception {
        mockMvc.perform(MockMvcRequestBuilders.get("/raids/1"))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.name").value("Blackwing Lair"));
    }

    @Test
    void saveRaidWithNameAndSize() throws Exception {
        saveRaid("{\"name\": \" Raid test \", \"raidSize\": 12, \"date\": 1796598000000, \"raidTextChannelId\": \"0\"}")
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.name").value("Raid test"))
                .andExpect(MockMvcResultMatchers.jsonPath("$.raidSize").value(12));
    }

    @Test
    void saveRaidWithoutSize() throws Exception {
        saveRaid("{\"name\": \"Raid test\", \"date\": 1796598000000, \"raidTextChannelId\": \"0\"}")
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.name").value("Raid test"))
                .andExpect(MockMvcResultMatchers.jsonPath("$.raidSize").doesNotExist());
    }

    @Test
    void saveRaidWithBlankNameIsRejected() throws Exception {
        saveRaid("{\"name\": \"  \", \"date\": 1796598000000, \"raidTextChannelId\": \"0\"}")
                .andExpect(MockMvcResultMatchers.status().isBadRequest());
    }

    @Test
    void saveRaidWithZeroSizeIsRejected() throws Exception {
        saveRaid("{\"name\": \"Raid test\", \"raidSize\": 0, \"date\": 1796598000000, \"raidTextChannelId\": \"0\"}")
                .andExpect(MockMvcResultMatchers.status().isBadRequest());
    }

    private org.springframework.test.web.servlet.ResultActions saveRaid(String json) throws Exception {
        return mockMvc.perform(
                MockMvcRequestBuilders.post("/raids").contentType(MediaType.APPLICATION_JSON).content(json));
    }
}
