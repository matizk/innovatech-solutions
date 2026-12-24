# Innovatech Solutions

Plataforma academica full stack para la gestion de proyectos, recursos humanos y tareas. El sistema integra frontend React, backend con microservicios Spring Boot, BFF, API Gateway, autenticacion JWT, roles y despliegue local con Docker Compose.

![Acceso a Innovatech Solutions](docs/img/login.png)

## Funcionalidades

- Autenticacion con JWT y roles (`USUARIO`, `JEFE_PROYECTO`, `ADMIN`).
- Gestion de proyectos, recursos humanos y tareas.
- Asignacion de responsables y empleados a proyectos.
- Dashboard con KPIs de tareas por estado, proyecto y responsable.
- Backend centralizado mediante API Gateway y BFF.
- Pruebas unitarias y cobertura JaCoCo en componentes backend.

## Tecnologias

- React
- Java 17
- Spring Boot
- Spring Security
- JWT
- Spring Data JPA
- H2 Database
- Maven
- Docker y Docker Compose
- JUnit, Mockito y JaCoCo

## Estructura

```text
innovatech-solutions/
  frontend/
  backend/
    api-gateway/
    bff/
    ms-auth/
    ms-proyectos/
    ms-recursos/
    ms-tareas/
    docker-compose.yml
  docs/
```

## Ejecucion

Requisito: Docker Desktop.

```powershell
cd backend
docker compose up -d --build
```

La aplicacion queda en http://localhost:3000 y el API Gateway en http://localhost:8085. Los detalles estan en [backend/DOCKER.md](backend/DOCKER.md).

## Pruebas

Cada componente del backend se prueba con Maven y JaCoCo exige un minimo de 60% de cobertura. Los resultados estan en [backend/INFORME_EV3_COBERTURA.md](backend/INFORME_EV3_COBERTURA.md).

## Estado

Proyecto academico consolidado para portafolio. Los repos originales separados fueron agrupados en una sola estructura para facilitar revision y presentacion profesional.
