# work

## Project Description
This project is a Clean Architecture scaffold using Angular, CSS, Node.js, and TypeScript.

## Setup Instructions
1. Install dependencies:
```
npm install
```
2. Development server:
```
npm start
```

## Clean Architecture Layers

- **Domain:** Contains entities, value objects, domain services, and repository interfaces. Pure business logic and rules, without dependencies on other layers.
- **Application:** Contains use cases, DTOs, and application services. Orchestrates domain objects to fulfill use cases, depends on domain only.
- **Infrastructure:** Implements interfaces, with database clients, external API adapters, and other I/O. Depends on domain and application layers.
- **Interfaces:** Entry points and adapters such as controllers and route handlers. Translates input into use case calls and use case output into responses. Depends on application layer only.

## Stack
- Angular (frontend framework)
- CSS (styling)
- Node.js (backend runtime)
- TypeScript (language)

## Notes
- Dependency rule is strictly enforced: interfaces → application → domain, infrastructure → application → domain.
- Business logic never leaves domain and application.
- Infrastructure and Interfaces layers are decoupled from each other.
