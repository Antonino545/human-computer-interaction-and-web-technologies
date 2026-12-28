package it.progetto.iumtweb.server_postgresql.Club;

import org.springframework.web.bind.annotation.RestController;
import java.util.List;

/**
 * This is a Rest Controller class for Club Services.
 * It provides various services related to Club.
 */
@RestController
public class ClubServices {
  private final ClubRepository clubRepository;

  /**
   * Constructor for ClubServices.
   * @param clubRepository A repository instance for accessing club data.
   */
  public ClubServices(ClubRepository clubRepository) {
    this.clubRepository = clubRepository;
  }

  /**
   * Fetches all clubs from the repository.
   * @return A list of all clubs.
   */
  public List<Club> getAllClubs() {
    return clubRepository.findAll();
  }

  /**
   * Fetches a specific club by its ID.
   * @param clubId The ID of the club to fetch.
   * @return The club with the given ID.
   */
  public Club getClub( long clubId) {
    return clubRepository.findByClubId( clubId);
  }

  /**
   * Fetches all international clubs (clubs not participating in the "IT1" competition).
   * @return A list of all international clubs.
   */
  public List<Club> getAllInternationalClubs() {
    return clubRepository.findAllBydomesticCompetitionIdNotIgnoreCaseContaining("IT1");
  }

  /**
   * Fetches all clubs, ordered by name in ascending order.
   * @return A list of all clubs, ordered by name.
   */
  public List<Club> getAllByOrderByNameAsc() {
    return clubRepository.findAllByOrderByNameAsc();
  }

  /**
   * Fetches clubs by their name.
   * @param name The name of the clubs to fetch.
   * @return A list of clubs with the given name.
   */
  public List<Club> getClubsByName(String name) {
    return clubRepository.findAllByNameIgnoreCaseAndUnaccented(name);
  }

  /**
   * Fetches international clubs by their name.
   * @param name The name of the clubs to fetch.
   * @return A list of international clubs with the given name.
   */
  public List<Club> getClubNameInternational(String name) {
    return clubRepository.findAllByNameIgnoreCaseAndUnaccentedAndDomesticCompetitionIdNotIgnoreCaseContaining(name, "IT1");
  }
}