FROM eclipse-temurin:25-jre

WORKDIR /app

COPY server/target/server-1.0.0.jar /app/lapinstance.jar

EXPOSE 8760

ENTRYPOINT ["java", "-jar", "/app/lapinstance.jar"]
