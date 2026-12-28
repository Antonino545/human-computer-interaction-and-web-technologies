package it.progetto.iumtweb.server_postgresql.Player;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;

/**
 * Represents a player entity in the database.
 * Each instance of this class corresponds to a row in the "players" table.
 */

@Entity
@Table(name = "players")
public class Player {
    @Id
    @Column(name = "player_id")
    private Long playerId;  //Unique identifier of the player

    @Column(name = "name", length = Integer.MAX_VALUE)
    private String name;  //Name of the player

    @Column(name = "last_season")
    private Long lastSeason;  // Last season played by the player.

    @Column(name = "current_club_id")
    private Long currentClubId; //Identifier of the player's current club
    @Column(name = "country_of_birth", length = Integer.MAX_VALUE)
    private String countryOfBirth;  //Country of birth of the player

    @Column(name = "city_of_birth", length = Integer.MAX_VALUE)
    private String cityOfBirth;  //City of birth of the player

    @Column(name = "country_of_citizenship", length = Integer.MAX_VALUE)
    private String countryOfCitizenship;  //Country of citizenship of the player

    @Column(name = "date_of_birth")
    private Instant dateOfBirth;  //Date of birth of the player

    @Column(name = "sub_position", length = Integer.MAX_VALUE)
    private String subPosition;  // Specific position of the player on the field (sub-position)

    @Column(name = "\"position\"", length = Integer.MAX_VALUE)
    private String position;  //General position of the player on the field

    @Column(name = "foot", length = Integer.MAX_VALUE)
    private String foot;  //Player's dominant foot

    @Column(name = "height_in_cm")
    private Double heightInCm;  //Height of the player in centimeters

    @Column(name = "market_value_in_eur")
    private Long marketValueInEur;  //Current market value of the player in euros

    @Column(name = "highest_market_value_in_eur")
    private Double highestMarketValueInEur;  // Highest market value reached by the player in euros

    @Column(name = "contract_expiration_date")
    private Instant contractExpirationDate;  //Expiration date of the player's contract

    @Column(name = "agent_name", length = Integer.MAX_VALUE)
    private String agentName;  // Name of the player's agent or representative

    @Column(name = "image_url", length = Integer.MAX_VALUE)
    private String imageUrl; //URL of the player's image

    @Column(name = "url", length = Integer.MAX_VALUE)
    private String url; //URL of the player's page on Transfermarkt

    @Column(name = "current_club_domestic_competition_id", length = Integer.MAX_VALUE)
    private String currentClubDomesticCompetitionId;  //Identifier of the domestic competition of the player's current club

    @Column(name = "current_club_name", length = Integer.MAX_VALUE)
    private String currentClubName;  //Name of the player's current club


    //There are getter and setter methods for each attribute that allow accessing and modifying the attribute values


    public Long getPlayerId() {
        return playerId;
    }

    public void setPlayerId(Long playerId) {
        this.playerId = playerId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Long getLastSeason() {
        return lastSeason;
    }

    public void setLastSeason(Long lastSeason) {
        this.lastSeason = lastSeason;
    }

    public Long getCurrentClubId() {
        return currentClubId;
    }

    public void setCurrentClubId(Long currentClubId) {
        this.currentClubId = currentClubId;
    }


    public String getCountryOfBirth() {
        return countryOfBirth;
    }

    public void setCountryOfBirth(String countryOfBirth) {
        this.countryOfBirth = countryOfBirth;
    }

    public String getCityOfBirth() {
        return cityOfBirth;
    }

    public void setCityOfBirth(String cityOfBirth) {
        this.cityOfBirth = cityOfBirth;
    }

    public String getCountryOfCitizenship() {
        return countryOfCitizenship;
    }

    public void setCountryOfCitizenship(String countryOfCitizenship) {
        this.countryOfCitizenship = countryOfCitizenship;
    }

    public Instant getDateOfBirth() {
        return dateOfBirth;
    }

    public void setDateOfBirth(Instant dateOfBirth) {
        this.dateOfBirth = dateOfBirth;
    }

    public String getSubPosition() {
        return subPosition;
    }

    public void setSubPosition(String subPosition) {
        this.subPosition = subPosition;
    }

    public String getPosition() {
        return position;
    }

    public void setPosition(String position) {
        this.position = position;
    }

    public String getFoot() {
        return foot;
    }

    public void setFoot(String foot) {
        this.foot = foot;
    }

    public Double getHeightInCm() {
        return heightInCm;
    }

    public void setHeightInCm(Double heightInCm) {
        this.heightInCm = heightInCm;
    }

    public Long getMarketValueInEur() {
        return marketValueInEur;
    }

    public void setMarketValueInEur(Long marketValueInEur) {
        this.marketValueInEur = marketValueInEur;
    }

    public Double getHighestMarketValueInEur() {
        return highestMarketValueInEur;
    }

    public void setHighestMarketValueInEur(Double highestMarketValueInEur) {
        this.highestMarketValueInEur = highestMarketValueInEur;
    }

    public Instant getContractExpirationDate() {
        return contractExpirationDate;
    }

    public void setContractExpirationDate(Instant contractExpirationDate) {
        this.contractExpirationDate = contractExpirationDate;
    }

    public String getAgentName() {
        return agentName;
    }

    public void setAgentName(String agentName) {
        this.agentName = agentName;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public String getCurrentClubDomesticCompetitionId() {
        return currentClubDomesticCompetitionId;
    }

    public void setCurrentClubDomesticCompetitionId(String currentClubDomesticCompetitionId) {
        this.currentClubDomesticCompetitionId = currentClubDomesticCompetitionId;
    }

    public String getCurrentClubName() {
        return currentClubName;
    }

    public void setCurrentClubName(String currentClubName) {
        this.currentClubName = currentClubName;
    }

}