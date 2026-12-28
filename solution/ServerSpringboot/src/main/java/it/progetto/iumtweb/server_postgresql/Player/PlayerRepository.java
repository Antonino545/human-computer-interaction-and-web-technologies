package it.progetto.iumtweb.server_postgresql.Player;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Interface defining a Spring Data JPA repository for handling data persistence operations
 * related to the Player entity.
 */
@Repository
public interface PlayerRepository extends JpaRepository<Player, Long> {

    /**
     * Custom query to find players by name and nationality.
     * @param name The name of the player to search for.
     * @param nationality The nationality of the player to search for.
     * @return List of players matching the provided name and nationality.
     */
    @Query("SELECT p FROM Player p WHERE " +
            "LOWER(p.name) LIKE LOWER(CONCAT('%', :name, '%')) " +
            "AND (:nationality IS NULL OR :nationality = 'Nation' OR LOWER(p.countryOfBirth) = LOWER(:nationality))")
    List<Player> findByNameAndNationality(String name,  String nationality);

    /**
     * Finds players ordered by market value in euros in descending order.
     * @return List of players ordered by market value in euros in descending order.
     */
    List<Player> findAllByOrderByMarketValueInEurDesc(); //Finds players ordered by market value in euros in descending order.

    /**
     * Finds players ordered by name in ascending order.
     * @return List of players ordered by name in ascending order.
     */
    List<Player> findAllByOrderByNameAsc();  //Finds players ordered by name in ascending order.

    /**
     * Finds a player given their ID.
     * @param playerId The ID of the player to retrieve.
     * @return The player with the provided ID.
     */
    Player findByPlayerId(Long playerId);  //Finds a player given their ID.

    /**
     * Custom SQL query to find all players belonging to a specific club by its ID
     * and having a contract expiration date after the current date.
     * @param currentClubId The ID of the club to search players for.
     * @return List of players belonging to the provided club ID.
     */
     @Query(value = "SELECT * " +
            "FROM Players p " +
            "WHERE p.current_club_id = ?1 AND contract_expiration_date > current_date ",
            nativeQuery = true)
    List<Player> findAllByCurrentClubId(Long currentClubId);

    /**
     * Finds players by their country of birth (nationality).
     * @param Nationality The nationality of the players to retrieve.
     * @return List of players with the provided nationality.
     */
    List<Player> findAllByCountryOfBirth(String Nationality);  //Find the players by Nationality

    /**
     * Custom query to retrieve all distinct nationalities of players.
     * @return List of all distinct nationalities.
     */
     @Query(value = "SELECT DISTINCT country_of_birth FROM players", nativeQuery = true)
    List<String> findAllDistinctNationalities();

   }