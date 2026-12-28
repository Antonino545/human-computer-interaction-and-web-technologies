package it.progetto.iumtweb.server_postgresql.Club;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * This class is a REST controller for managing clubs.
 * It handles HTTP requests and responses and uses ClubServices for the business logic.
 * The base URL for all endpoints in this controller is "/club".
 */
@RestController
@RequestMapping("club")
public class ClubController {
  private final ClubServices clubServices;

  /**
   * Constructor for the ClubController.
   * @param clubServices the ClubServices instance for handling business logic.
   */
  @Autowired
  public ClubController(ClubServices clubServices) {
    this.clubServices = clubServices;
  }

  /**
   * Endpoint for retrieving all clubs.
   * @return an Iterable of all clubs.
   */
  @PostMapping("all")
  public Iterable<Club> retrieveAllClubs() {
    return clubServices.getAllClubs();
  }

  /**
   * Endpoint for retrieving a club by its ID.
   * @param clubId the ID of the club to retrieve.
   * @return the Club with the given ID.
   */
  @PostMapping("{club_id}")
  public Club retrieveClubById(@PathVariable("club_id") long clubId) {
    return clubServices.getClub(clubId);
  }

  /**
   * Endpoint for retrieving all international clubs.
   * @return an Iterable of all international clubs.
   */
  @PostMapping("international")
  public Iterable<Club> retrieveAllInternationalClubs() {
    return clubServices.getAllInternationalClubs();
  }

  /**
   * Endpoint for retrieving all clubs sorted by name.
   * @return an Iterable of all clubs sorted by name.
   */
  @PostMapping("sortedByName")
  public Iterable<Club> retrieveAllClubsSortedByName() {
    return clubServices.getAllByOrderByNameAsc();
  }

  /**
   * Endpoint for retrieving clubs by name.
   * @param name the name of the clubs to retrieve.
   * @return a List of clubs with the given name.
   */
  @PostMapping("search/{name}")
  public List<Club> retrieveClubsByName(@PathVariable String name) {
    return clubServices.getClubsByName(name);
  }

  /**
   * Endpoint for retrieving clubs by name in international competitions.
   * @param name the name of the clubs to retrieve.
   * @return a List of clubs with the given name in international competitions.
   */
  @PostMapping("searchinternational/{name}")
  public List<Club> retrieveClubsByNameInternational(@PathVariable String name) {
    return clubServices.getClubNameInternational(name);
  }
}