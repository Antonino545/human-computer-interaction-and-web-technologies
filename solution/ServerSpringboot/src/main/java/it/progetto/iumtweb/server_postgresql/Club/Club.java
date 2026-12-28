package it.progetto.iumtweb.server_postgresql.Club;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 * This is the Club entity class.
 * It represents a club in the database with various attributes.
 */
@Entity
@Table(name = "clubs")
public class Club {
  @Id
  @Column(name = "club_id")
  private Long clubId; // Unique identifier for the club

  @Column(name = "name", length = Integer.MAX_VALUE)
  private String name; // Name of the club

  @Column(name = "domestic_competition_id", length = Integer.MAX_VALUE)
  private String domesticCompetitionId; // Identifier for the domestic competition the club is part of

  @Column(name = "squad_size")
  private Long squadSize; // Size of the club's squad

  @Column(name = "average_age")
  private Double averageAge; // Average age of the club's players

  @Column(name = "foreigners_number")
  private Long foreignersNumber; // Number of foreign players in the club

  @Column(name = "foreigners_percentage")
  private Double foreignersPercentage; // Percentage of foreign players in the club

  @Column(name = "national_team_players")
  private Long nationalTeamPlayers; // Number of players in the club who are also in the national team

  @Column(name = "stadium_name", length = Integer.MAX_VALUE)
  private String stadiumName; // Name of the club's stadium

  @Column(name = "stadium_seats")
  private Long stadiumSeats; // Number of seats in the club's stadium

  @Column(name = "net_transfer_record")
  private Double netTransferRecord; // Net transfer record of the club

  @Column(name = "last_season")
  private Long lastSeason; // The last season the club participated in

  @Column(name = "url", length = Integer.MAX_VALUE)
  private String url; // URL of the club's website

  // Getters and setters for all the attributes follow
  // Each getter returns the current value of the attribute
  // Each setter sets a new value for the attribute
  public Long getClubId() {
    return clubId;
  }

  public void setClubId(Long clubId) {
    this.clubId = clubId;
  }

  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  public String getDomesticCompetitionId() {
    return domesticCompetitionId;
  }

  public void setDomesticCompetitionId(String domesticCompetitionId) {
    this.domesticCompetitionId = domesticCompetitionId;
  }

  public Long getSquadSize() {
    return squadSize;
  }

  public void setSquadSize(Long squadSize) {
    this.squadSize = squadSize;
  }

  public Double getAverageAge() {
    return averageAge;
  }

  public void setAverageAge(Double averageAge) {
    this.averageAge = averageAge;
  }

  public Long getForeignersNumber() {
    return foreignersNumber;
  }

  public void setForeignersNumber(Long foreignersNumber) {
    this.foreignersNumber = foreignersNumber;
  }

  public Double getForeignersPercentage() {
    return foreignersPercentage;
  }

  public void setForeignersPercentage(Double foreignersPercentage) {
    this.foreignersPercentage = foreignersPercentage;
  }

  public Long getNationalTeamPlayers() {
    return nationalTeamPlayers;
  }

  public void setNationalTeamPlayers(Long nationalTeamPlayers) {
    this.nationalTeamPlayers = nationalTeamPlayers;
  }

  public String getStadiumName() {
    return stadiumName;
  }

  public void setStadiumName(String stadiumName) {
    this.stadiumName = stadiumName;
  }

  public Long getStadiumSeats() {
    return stadiumSeats;
  }

  public void setStadiumSeats(Long stadiumSeats) {
    this.stadiumSeats = stadiumSeats;
  }

  public Double getNetTransferRecord() {
    return netTransferRecord;
  }

  public void setNetTransferRecord(Double netTransferRecord) {
    this.netTransferRecord = netTransferRecord;
  }

  public Long getLastSeason() {
    return lastSeason;
  }

  public void setLastSeason(Long lastSeason) {
    this.lastSeason = lastSeason;
  }

  public String getUrl() {
    return url;
  }

  public void setUrl(String url) {
    this.url = url;
  }

}