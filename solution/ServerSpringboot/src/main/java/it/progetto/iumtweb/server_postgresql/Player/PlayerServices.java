package it.progetto.iumtweb.server_postgresql.Player;


import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * This class represents a REST controller for managing player-related requests.
 * It provides endpoints for fetching all players, searching players by name and nationality,
 * ordering players by market value and name, retrieving a player by ID,
 * retrieving players belonging to a specific club by its ID,
 * retrieving players by nationality, and retrieving all distinct nationalities of players.
 */
@RestController
public class PlayerServices {

    private final PlayerRepository playerRepository;

    /**
     * Constructor for PlayerServices.
     * @param playerRepository The repository for player-related database operations.
     */
    public PlayerServices(PlayerRepository playerRepository) {
        this.playerRepository = playerRepository;
    }

    /**
     * Fetches all players from the database.
     * @return List of all players.
     */
    public List<Player> getAllPlayer() {
        return playerRepository.findAll();
    }

    /**
     * Searches players by name and nationality.
     * @param name The name of the player to search for.
     * @param nationality The nationality of the player to search for.
     * @return List of players matching the provided name and nationality.
     */
    public List<Player> getPlayerByNameAndNationality(String name, String nationality) {
        if ("Nation".equalsIgnoreCase(nationality)) {
            nationality = null;
        }
        return playerRepository.findByNameAndNationality(name, nationality);
    }

    /**
     * Returns a list of players ordered by market value in euros in descending order.
     * @return List of players ordered by market value in euros in descending order.
     */
    public List<Player> getPlayerOrderByMarketValue() {
        return playerRepository.findAllByOrderByMarketValueInEurDesc();
    }

    /**
     * Returns a list of players ordered by name in ascending order.
     * @return List of players ordered by name in ascending order.
     */
    public List<Player> getPlayerNameOrderByAsc() {
        return playerRepository.findAllByOrderByNameAsc();
    }

    /**
     * Retrieves a player by their ID.
     * @param playerId The ID of the player to retrieve.
     * @return The player with the provided ID.
     */
    public Player getPlayerById(Long playerId) {
        return playerRepository.findByPlayerId(playerId);
    }

    /**
     * Returns a list of players who belong to a specific club identified by its ID
     * and have a contract expiration date after the current date.
     * @param currentClubId The ID of the club to search players for.
     * @return List of players belonging to the provided club ID.
     */
    public List<Player> getCurrentClubId(Long currentClubId) {
        return playerRepository.findAllByCurrentClubId(currentClubId);
    }

    /**
     * Retrieves players by their nationality.
     * @param nationality The nationality of the players to retrieve.
     * @return List of players with the provided nationality.
     */
    public List<Player> getPlayerByNationality(String nationality) {
        return playerRepository.findAllByCountryOfBirth(nationality);
    }

    /**
     * Retrieves all distinct nationalities of players.
     * @return List of all distinct nationalities.
     */
    public List<String> getDistinctNationalities() {
        return playerRepository.findAllDistinctNationalities();
    }
}
