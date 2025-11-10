# Build aşaması için Maven imajını kullanıyoruz
FROM maven:3.8.6-eclipse-temurin-17 AS build

# Çalışma dizinini belirliyoruz
WORKDIR /app

# Önce sadece pom.xml'i kopyalayarak önbellek avantajı sağlıyoruz
COPY pom.xml .

# Bağımlılıkları indiriyoruz
RUN mvn dependency:go-offline -B

# Kaynak kodlarımızı kopyalıyoruz
COPY src src

# Uygulamayı derliyoruz
RUN mvn package -DskipTests

# Çalışma zamanı için daha hafif bir imaj oluşturuyoruz
FROM eclipse-temurin:17-jre-jammy

# Çalışma dizinini belirliyoruz
WORKDIR /app

# Derlenmiş uygulamayı kopyalıyoruz
COPY --from=build /app/target/*.jar app.jar

# Uygulama portunu belirtiyoruz
EXPOSE 8080

# Uygulamayı çalıştırıyoruz
ENTRYPOINT ["java", "-jar", "app.jar"]
