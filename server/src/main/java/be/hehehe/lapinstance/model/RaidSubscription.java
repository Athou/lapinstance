package be.hehehe.lapinstance.model;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import jakarta.validation.constraints.NotNull;

import lombok.Getter;
import lombok.Setter;

import java.util.Date;

/** A subscription to a {@link Raid}. This is the RSVP of a {@link UserCharacter} to a specific {@link Raid}. */
@Entity
@Table(name = "RAID_SUBSCRIPTIONS")
@Getter
@Setter
public class RaidSubscription extends AbstractModel {

    @NotNull
    @JsonProperty(required = true)
    @Temporal(TemporalType.TIMESTAMP)
    private Date date;

    @NotNull
    @JsonProperty(required = true)
    @ManyToOne
    private Raid raid;

    @NotNull
    @JsonProperty(required = true)
    @Enumerated(EnumType.STRING)
    private RaidSubscriptionResponse response;

    @ManyToOne private UserCharacter character;

    @NotNull
    @JsonProperty(required = true)
    @ManyToOne
    private User user;
}
