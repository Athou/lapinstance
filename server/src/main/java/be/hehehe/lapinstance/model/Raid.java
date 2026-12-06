package be.hehehe.lapinstance.model;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Table;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import jakarta.validation.constraints.NotNull;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Getter;
import lombok.Setter;

/**
 * An actual run of a {@link Raid}.
 */
@Entity
@Table(name = "RAIDS")
@Getter
@Setter
public class Raid extends AbstractModel {

	/**
	 * The starting time of the raid
	 * 
	 */
	@NotNull
	@JsonProperty(required = true)
	@Temporal(TemporalType.TIMESTAMP)
	private Date date;

	private String comment;

	@NotNull
	@JsonProperty(required = true)
	@Enumerated(EnumType.STRING)
	private RaidType raidType;

	/**
	 * max number of participants
	 * 
	 */
	@JsonProperty
	private Integer raidSize;

	private String discordMessageId;

	@NotNull
	@JsonProperty(required = true)
	private String discordTextChannelId;

	public final String getFormattedDate() {
		return new SimpleDateFormat("EEEE dd MMMM yyyy HH:mm", Locale.FRENCH).format(getDate());
	}

}
