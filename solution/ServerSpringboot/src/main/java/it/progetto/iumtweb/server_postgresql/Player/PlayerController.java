package it.progetto.iumtweb.server_postgresql.Player;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import it.progetto.iumtweb.server_postgresql.Player.PlayerServices;

import java.security.PKCS12Attribute;
import java.util.List;


/**
 * REST controller for handling player-related requests.
 * Provides endpoints for fetching all players, searching players by name and nationality,
 * ordering players by market value and name, and retrieving players by ID and club ID.
 */
@RestController
@RequestMapping("player")
public class PlayerController {

    private final PlayerServices playerServices;

    /**
     * Constructor for PlayerController.
     * @param playerServices The service for managing player-related operations.
     */
    @Autowired
    public PlayerController(PlayerServices playerServices){
        this.playerServices=playerServices;
    }

    /**
     * Endpoint to retrieve all players.
     * @return Iterable list of all players.
     */
    @PostMapping("getPlayers")
    public Iterable<Player> getPlayer(){
        return playerServices.getAllPlayer();
    }

    /**
     * Endpoint to search players by name and nationality.
     * @param name The name of the player to search for.
     * @param nationality The nationality of the player to search for.
     * @return List of players matching the provided name and nationality.
     */
    @PostMapping("search/{name}/{nationality}")

    public List<Player> getPlayerByName(@PathVariable String name, @PathVariable String nationality){
        return playerServices.getPlayerByNameAndNationality(name, nationality);
    }

    /**
     * Endpoint to retrieve players ordered by market value.
     * @return List of players ordered by market value.
     */
    @PostMapping( "orderByMarketValue")
    public List<Player> getPlayerByMarketValue(){return playerServices.getPlayerOrderByMarketValue();}

    /**
     * Endpoint to retrieve players ordered by name in ascending order.
     * @return List of players ordered by name in ascending order.
     */
    @PostMapping("orderByName")
    public List<Player> getPlayerOrderByName(){return playerServices.getPlayerNameOrderByAsc();}

    /**
     * Endpoint to retrieve a player by their ID.
     * @param playerId The ID of the player to retrieve.
     * @return The player with the provided ID.
     */
    @PostMapping("searchbyid/{playerId}")
    public Player getPlayerById(@PathVariable Long playerId){return playerServices.getPlayerById(playerId);}

    /**
     * Endpoint to retrieve players by their current club ID.
     * @param currentClubId The ID of the club to search players for.
     * @return List of players belonging to the provided club ID.
     */
    @PostMapping("searchByClubId/{currentClubId}")
    public  List<Player> getCurrentClubId(@PathVariable Long currentClubId){return playerServices.getCurrentClubId(currentClubId);}

    /**
     * Endpoint to retrieve players by their nationality.
     * @param Nationality The nationality of the players to retrieve.
     * @return List of players with the provided nationality.
     */
    @PostMapping("nationality/{Nationality}")
    public List<Player> getPlayerByNationality(@PathVariable String Nationality){return  playerServices.getPlayerByNationality(Nationality);}

    /**
     * Endpoint to retrieve all distinct nationalities of players.
     * @return List of all distinct nationalities.
     */
    @PostMapping("getAllDistinctNationalities")
    public List<String> getAllDistinctNationalities(){return playerServices.getDistinctNationalities();}


}
