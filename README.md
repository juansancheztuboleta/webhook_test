# Plantilla NestJS Reutilizable

![Logo](./.github/images/banner_tuboleta.jpg)

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

## Descripción

Esta es una **plantilla reutilizable** para iniciar nuevos proyectos con NestJS. Está diseñada para ser copiada y utilizada como punto de partida para aplicaciones backend empresariales.

### Características Incluidas

- **Framework**: NestJS con TypeScript
- **Servidor HTTP**: Fastify (alto rendimiento)
- **Base de Datos**: TypeORM con soporte para SQL Server
- **Autenticación**: JWT con guards
- **Validación**: Class-validator y class-transformer
- **Configuración**: Gestión de variables de entorno
- **Logging**: Sistema de logs estructurado
- **Manejo de Excepciones**: Filtros globales de excepciones
- **Servicios HTTP**: Cliente Axios configurado
- **Encriptación**: Utilidades de cifrado
- **Health Check**: Endpoint de monitoreo
- **Tests**: Configuración con Jest
- **Linting**: ESLint + Prettier
- **Compilación**: SWC (rápida compilación)

## Cómo Usar esta Plantilla

### 1. Copiar el Proyecto

```bash
# Clonar o copiar esta plantilla a tu nuevo proyecto
git clone <url-plantilla> mi-nuevo-proyecto
cd mi-nuevo-proyecto
```

### 2. Configurar Dependencias

```bash
# Instalar dependencias
npm install
# o si prefieres pnpm
pnpm install
```

### 3. Personalizar Configuración

- Actualiza el `name` en `package.json` con el nombre de tu proyecto
- Modifica las variables de entorno en `.env`
- Ajusta la configuración de la base de datos según necesites

### 4. Ejecutar el Proyecto

#### Modo Desarrollo

```bash
# development con hot reload
npm run dev

# watch mode
npm run start:dev
```

#### Modo Producción

```bash
# build
npm run build

# producción
npm run start:prod
```

## Estructura del Proyecto

```
src/
├── api-settings/     # Configuración de API
├── auth/            # Autenticación JWT
├── encrypt/         # Utilidades de encriptación
├── example/         # Módulo de ejemplo
├── exceptions/      # Manejo global de excepciones
├── health/          # Health check endpoint
├── http-services/   # Cliente HTTP configurado
├── logging/         # Sistema de logs
├── persistence/     # Configuración TypeORM
├── shared/          # Utilidades compartidas
├── app.module.ts    # Módulo principal
└── main.ts          # Punto de entrada
```

## Scripts Disponibles

- `npm run dev` - Modo desarrollo con debug
- `npm run start:dev` - Modo watch
- `npm run start:prod` - Modo producción
- `npm run build` - Compilar proyecto
- `npm run test` - Ejecutar tests
- `npm run test:cov` - Tests con coverage
- `npm run lint` - Linting y corrección
- `npm run format` - Formatear código


## Comandos Útiles de NestJS

NestJS es un framework progresivo de Node.js para construir aplicaciones backend eficientes y escalables. Algunos comandos útiles:

```bash
# Crear un nuevo módulo
nest generate module <module-name>

# Crear un nuevo controlador
nest generate controller <controller-name>

# Crear un nuevo servicio
nest generate service <service-name>

# Crear un guard
nest generate guard <guard-name>

# Crear un interceptor
nest generate interceptor <interceptor-name>

# Crear un pipe
nest generate pipe <pipe-name>

# Crear un DTO
nest generate class <class-name>
```

## Notas Importantes

- Esta plantilla está configurada para usar **Fastify** como servidor HTTP (mejor rendimiento que Express)
- La configuración de base de datos usa **SQL Server** por defecto, pero puede cambiarse fácilmente
- Todos los módulos están preparados para ser extendidos según las necesidades del proyecto
- El sistema de autenticación JWT está implementado y listo para usar

## Documentación

Para más información sobre NestJS, visita la [Documentación Oficial de NestJS](https://docs.nestjs.com).

---

**Esta plantilla está lista para ser copiada y adaptada a tus nuevos proyectos NestJS.**
