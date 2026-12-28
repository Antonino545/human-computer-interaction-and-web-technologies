package it.progetto.iumtweb.server_postgresql.CompetitionEur;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;


/**
 * This class provides services for managing Competitions in Euros.
 * It interacts with the CompetitionsEurRepository to perform CRUD operations.
 */
@RestController

public class CompetitionEurServices {
  private final CompetitionsEurRepository CompetitionEurRepository;

  /**
   * Constructor for CompetitionEurServices.
   * @param CompetitionEurRepository The repository for CompetitionsEur entities.
   */
  public CompetitionEurServices(CompetitionsEurRepository CompetitionEurRepository) {
    this.CompetitionEurRepository = CompetitionEurRepository;
  }

  /**
   * Retrieves all competitions.
   * @return A list of all CompetitionsEur entities.
   */
  public List<CompetitionsEur> getAllCompetitionEur() {
    return CompetitionEurRepository.findAll();
  }
  /**
   * Searches for competitions by name.
   * @param name The name of the competition to search for.
   * @return A list of CompetitionsEur entities that match the given name.
   */
  public List<CompetitionsEur> getCompetitionEurByName(String name) {
    return CompetitionEurRepository.findCompetitionsEurByCompetitionNameContainingIgnoreCase(name);
  }

  /**
   * Retrieves a competition by its ID.
   * @param Competitionid The ID of the competition to retrieve.
   * @return The CompetitionsEur entity with the given ID.
   */
  public CompetitionsEur getCompetitionEurById(String Competitionid) {
    return CompetitionEurRepository.findCompetitionsEurBycompetitionId(Competitionid);
  }


  /**
   * Retrieves all competitions sorted in ascending order by name.
   * @return A list of CompetitionsEur entities sorted by name in ascending order.
   */
  public List<CompetitionsEur> getAllCompetitionEurAsc(){
    return CompetitionEurRepository.findAllByOrderByCompetitionNameAsc();
  }


}
