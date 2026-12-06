package be.hehehe.lapinstance.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Getter;
import lombok.Setter;

/**
 * A member of the guild. A {@link User} represents a physical person and thus multiple {@link UserCharacter}.
 */
@Entity
@Table(name = "USERS")
@Getter
@Setter
public class User extends AbstractModel {

	@NotBlank
	@JsonProperty(required = true)
	private String name;

	@NotBlank
	@JsonProperty(required = true)
	private String discordId;

	@JsonProperty(required = true)
	private boolean disabled;

}
