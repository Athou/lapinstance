package be.hehehe.lapinstance.model;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import lombok.Getter;
import lombok.Setter;

/** One of the in-game character of a specific {@link User}. */
@Entity
@Table(name = "USER_CHARACTERS")
@Getter
@Setter
public class UserCharacter extends AbstractModel {

    @NotBlank
    @JsonProperty(required = true)
    private String name;

    @NotNull
    @JsonProperty(required = true)
    @Enumerated(EnumType.STRING)
    private CharacterSpec spec;

    @Enumerated(EnumType.STRING)
    private CharacterSpec offSpec;

    @NotNull
    @JsonProperty(required = true)
    private boolean main;

    @NotNull
    @JsonProperty(required = true)
    @ManyToOne
    private User user;
}
