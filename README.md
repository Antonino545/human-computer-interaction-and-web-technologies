# Human-Computer Interaction and Web Technologies

A web app for exploring football statistics: competitions, clubs, players and matches, with user accounts, favourites and a live chat. Built in a team of three for the course (Interazione Uomo-Macchina e Tecnologie Web) at the University of Turin, 2023/2024.

The focus is the back end: one main server receives every request and passes it to the service that owns the data.

```
Browser ── Main server (Express, :3000) ─┬─ Games and events          Express, :3001 ┐
             pages, API, Socket.IO chat  ├─ Appearances and line-ups  Express, :3002 │ MongoDB
                                         ├─ Club games and valuations Express, :3005 │
                                         ├─ Users and chat messages   Express, :4000 ┘
                                         └─ Clubs, players,           Spring Boot,
                                            competitions              :8081            PostgreSQL
```

Data that keeps growing (matches, events, line-ups, valuations) is in MongoDB. Data that rarely changes (clubs, players, competitions) is in PostgreSQL.

## What's inside

```
solution/
  MainServerExpress/     main server, web pages and chat
  ServerExpress/         the four Express services on MongoDB
  ServerSpringboot/      the Spring Boot service on PostgreSQL
  IUM/
    Clean_data_DB/       notebooks that clean the data and load the databases
    Analysis/            notebooks with the data analysis and charts
database/
  football.dump          PostgreSQL dump
docs/
  api/                   API descriptions (OpenAPI)
  screenshots/
```

## Running it

You need Node.js, Java 17, MongoDB and PostgreSQL 16.

1. **PostgreSQL:** create a database called `football` and restore the dump:

   ```sh
   createdb football
   pg_restore --no-owner -d football database/football.dump
   ```

   Then set your own user and password in `solution/ServerSpringboot/src/main/resources/application.properties` and in the notebooks (they say `change_me`).
2. **MongoDB:** start it on the default port. The notebooks in `Clean_data_DB` fill the `football` database from the course CSV files, which are not included here.
3. **Spring Boot service:** in `solution/ServerSpringboot`, run `./gradlew bootRun`.
4. **Express services and main server:** in each of the four folders in `solution/ServerExpress`, and then in `solution/MainServerExpress`, run `npm install` and `npm start`.

Open <http://localhost:3000>.

## Limitations

- It is a course project meant to run on one computer: service addresses and the key that signs login tokens are written in the code.
- The data is a fixed dataset, not a live feed.
