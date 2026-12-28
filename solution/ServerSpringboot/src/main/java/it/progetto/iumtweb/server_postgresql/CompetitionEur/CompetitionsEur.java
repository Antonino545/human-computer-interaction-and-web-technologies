package it.progetto.iumtweb.server_postgresql.CompetitionEur;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
/**
 * This is an Entity class representing a competition in Euros.
 * It maps to the "competitions_eur" table in the database.
 * Each instance of this class represents a single row in the table.
 */
@Entity
@Table(name = "competitions_eur")
public class CompetitionsEur {
  @Id
  @Column(name = "competition_id", length = Integer.MAX_VALUE)
  private String competitionId;

  @Column(name = "competition_name", length = Integer.MAX_VALUE)
  private String competitionName;

  @Column(name = "sub_type", length = Integer.MAX_VALUE)
  private String subType;

  @Column(name = "type", length = Integer.MAX_VALUE)
  private String type;

  @Column(name = "country_id")
  private Long countryId;

  @Column(name = "country_name", length = Integer.MAX_VALUE)
  private String countryName;

  @Column(name = "domestic_league_code", length = Integer.MAX_VALUE)
  private String domesticLeagueCode;

  @Column(name = "url", length = Integer.MAX_VALUE)
  private String url;

  public String getCompetitionId() {
    return competitionId;
  }

  public void setCompetitionId(String competitionId) {
    this.competitionId = competitionId;
  }

  public String getCompetitionName() {
    return competitionName;
  }

  public void setCompetitionName(String competitionName) {
    this.competitionName = competitionName;
  }

  public String getSubType() {
    return subType;
  }

  public void setSubType(String subType) {
    this.subType = subType;
  }

  public String getType() {
    return type;
  }

  public void setType(String type) {
    this.type = type;
  }

  public Long getCountryId() {
    return countryId;
  }

  public void setCountryId(Long countryId) {
    this.countryId = countryId;
  }

  public String getCountryName() {
    return countryName;
  }

  public void setCountryName(String countryName) {
    this.countryName = countryName;
  }

  public String getDomesticLeagueCode() {
    return domesticLeagueCode;
  }

  public void setDomesticLeagueCode(String domesticLeagueCode) {
    this.domesticLeagueCode = domesticLeagueCode;
  }

  public String getUrl() {
    return url;
  }

  public void setUrl(String url) {
    this.url = url;
  }

}