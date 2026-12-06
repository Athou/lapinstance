# Lapinstance

WoW Classic raid management and discord integration for Les Lapins de Lumière (EU-Sulfuron).

- Users log in with their discord account
- Guild master manages raids from the website
- Guild members can subscribe to raids from the website or via discord reactions
- Guild master can send reminders to members that are not yet subscribed to a raid
- Displays Onyxia resets on the calendar

![Raid calendar](https://i.imgur.com/gncwg4P.png "Raid calendar")

![Raid page](https://i.imgur.com/eVbqA6J.png "Raid page")

![Discord integration](https://i.imgur.com/b6InkwS.png "Discord integration")

## Build for production

```bash
mvnw clean install
```

## Docker

CI publishes an image to the GitHub container registry for the default branch (`latest`) and for tags:

```bash
docker run -p 8760:8760 -v ./config:/app/config -v ./sessions:/app/sessions ghcr.io/athou/lapinstance
```

Configuration goes in `config/application.yml` (same keys as `application-default.yml.example`, plus the
datasource) or in environment variables (e.g. `JDA_DISCORD_TOKEN`, `SPRING_DATASOURCE_URL`).

To build the image locally, build the jar first:

```bash
mvnw verify
docker build -t lapinstance .
```

## Develop on your machine

### Backend

Lapinstance can start out of the box without discord integration. To enable Discord integration, create an application on https://discordapp.com/developers/applications, copy (not rename)
`src/main/resources/application-default.yml.example` to `src/main/resources/application-default.yml`
and fill all the fields (icons are optional).

#### Start in an IDE

```
run LapinstanceApplication.java
```

#### Start from the command line

```bash
mvnw spring-boot:run
```

### Frontend

```bash
npm start
```

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

[MIT](https://choosealicense.com/licenses/mit/)
