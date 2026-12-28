package it.progetto.iumtweb.server_postgresql.Club;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * This interface is a Spring Data JPA repository for Club entities.
 * It provides methods for performing common database operations.
 * Spring automatically implements this interface at runtime.
 */
@Repository
public interface ClubRepository extends JpaRepository<Club, Long> {

  /**
   * Finds all clubs whose name contains the given string, ignoring case and accents.
   * @param name the string to search for in club names.
   * @return a list of clubs whose name contains the given string.
   */
  @Query("SELECT c FROM Club c WHERE lower(function('unaccent', c.name)) LIKE lower(function('unaccent', concat('%', :name, '%')))")
  List<Club> findAllByNameIgnoreCaseAndUnaccented(@Param("name") String name);


  /**
   * Finds all clubs and sorts them in ascending order by name.
   * @return a list of all clubs, sorted by name.
   */
  List<Club> findAllByOrderByNameAsc(); // Ordina i club in ordine alfabetico

  /**
   * Finds a club by its ID.
   * @param clubId the ID of the club to find.
   * @return the club with the given ID, or null if no such club exists.
   */
  Club findByClubId(Long clubId);

  /**
   * Finds clubs whose domestic competition ID does not contain the given string, ignoring case.
   * @param domesticCompetitionId the string to exclude from domestic competition IDs.
   * @return a list of clubs whose domestic competition ID does not contain the given string.
   */
  List<Club> findAllBydomesticCompetitionIdNotIgnoreCaseContaining(String domesticCompetitionId);

  /**
   * Finds all clubs whose name contains the given string, ignoring case and accents,
   * and whose domestic competition ID does not contain the given string, ignoring case.
   * @param name the string to search for in club names.
   * @param competitionId the string to exclude from domestic competition IDs.
   * @return a list of clubs whose name contains the given string and whose domestic competition ID does not contain the given string.
   */
  @Query("SELECT c FROM Club c WHERE lower(function('unaccent', c.name)) LIKE lower(function('unaccent', concat('%', :name, '%'))) AND lower(c.domesticCompetitionId) NOT LIKE lower(concat('%', :competitionId, '%'))")
  List<Club> findAllByNameIgnoreCaseAndUnaccentedAndDomesticCompetitionIdNotIgnoreCaseContaining(@Param("name") String name, @Param("competitionId") String competitionId);

  }