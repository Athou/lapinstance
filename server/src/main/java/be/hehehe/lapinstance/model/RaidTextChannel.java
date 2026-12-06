package be.hehehe.lapinstance.model;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.validation.constraints.NotNull;

import lombok.Value;

@Value
public class RaidTextChannel {

    @NotNull
    @JsonProperty(required = true)
    private String id;

    @NotNull
    @JsonProperty(required = true)
    private String name;
}
