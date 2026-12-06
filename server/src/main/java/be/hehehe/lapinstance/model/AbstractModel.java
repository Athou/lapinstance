package be.hehehe.lapinstance.model;

import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.MappedSuperclass;
import jakarta.validation.constraints.NotNull;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Getter;
import lombok.Setter;

@MappedSuperclass
@Getter
@Setter
public class AbstractModel {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@NotNull
	@JsonProperty(required = true)
	private long id;

}
