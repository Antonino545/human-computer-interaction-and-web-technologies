package it.progetto.iumtweb.server_postgresql.CompetitionEur;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * This interface defines methods for accessing CompetitionsEur entities in the database.
 * It extends JpaRepository to inherit basic CRUD operations.
 */
public interface CompetitionsEurRepository extends JpaRepository<CompetitionsEur, String> {
  /**
   * Finds CompetitionsEur entities by name, ignoring case.
   * @param name The name of the competition to search for.
   * @return A list of CompetitionsEur entities that contain the given name (case-insensitive).
   */
  List<CompetitionsEur> findCompetitionsEurByCompetitionNameContainingIgnoreCase(String name);

  /**
   * Retrieves all CompetitionsEur entities sorted in ascending order by name.
   * @return A list of CompetitionsEur entities sorted by name in ascending order.
   */
  List<CompetitionsEur>  findAllByOrderByCompetitionNameAsc();

  /**
   * Finds a CompetitionsEur entity by its ID.
   * @param Competitionid The ID of the competition to retrieve.
   * @return The CompetitionsEur entity with the given ID, or null if not found.
   */
  CompetitionsEur findCompetitionsEurBycompetitionId(String Competitionid);
}