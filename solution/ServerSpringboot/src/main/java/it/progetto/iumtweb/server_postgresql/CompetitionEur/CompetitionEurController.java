package it.progetto.iumtweb.server_postgresql.CompetitionEur;

import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * This is a REST controller for managing Competitions in Euros.
 * It provides endpoints for getting all competitions, searching by name, and getting a competition by its ID.
 * It uses the CompetitionEurServices to interact with the data layer.
 */
@RestController
@RequestMapping("CompetitionEur")
public class CompetitionEurController {

  private final CompetitionEurServices competitionEurServices;

  /**
   * Constructor for the CompetitionEurController.
   * @param competitionEurServices The service to be used for managing competitions.
   */
  public CompetitionEurController(CompetitionEurServices competitionEurServices) {
    this.competitionEurServices = competitionEurServices;
  }

  /**
   * Endpoint for getting all competitions.
   * @return An iterable of all CompetitionsEur.
   */
  @PostMapping("all")
  public Iterable<CompetitionsEur> getCompetitionEur() {
    return competitionEurServices.getAllCompetitionEur();
  }

  /**
   * Endpoint for getting all competitions sorted in ascending order.
   * @return An iterable of all CompetitionsEur sorted by name in ascending order.
   */
  @PostMapping("allAsc")
  public Iterable<CompetitionsEur> getAllCompetitionEurAsc() {
    return competitionEurServices.getAllCompetitionEurAsc();
  }

  /**
   * Endpoint for searching competitions by name.
   * @param name The name of the competition to search for.
   * @return A list of CompetitionsEur that match the given name.
   */
  @PostMapping("search/{name}")
  public List<CompetitionsEur> getClubsByName(@PathVariable String name) {
    return competitionEurServices.getCompetitionEurByName(name);
  }

  /**
   * Endpoint for getting a competition by its ID.
   * @param Competitionid The ID of the competition to retrieve.
   * @return The CompetitionsEur with the given ID.
   */
  @PostMapping("{Competitionid}")
  public CompetitionsEur getCompetitionEurById(@PathVariable String Competitionid) {
    return competitionEurServices.getCompetitionEurById(Competitionid);
  }
}