# @nodeboot/starter-actuator

## 1.10.0

### Minor Changes

-   8e3356b: **Breaking:** `GET /actuator/config` is removed. It returned the whole resolved configuration tree, including secrets interpolated from environment variables, to anyone who could reach the actuator. Nothing replaces it. The endpoint is gone from every adapter (Express, Fastify, Koa, Hono, native HTTP), from the `/actuator` endpoint list, and from the docs; the adapters no longer resolve `ConfigService`.

## 1.9.2

### Patch Changes

-   Updated dependencies
    -   @nodeboot/engine@1.9.2

## 1.9.1

### Patch Changes

-   33e53cc: The error thrown when the actuator cannot find an IoC container no longer tells you to add `@EnableDI(Container)`, since a default container is always available.
-   Updated dependencies
    -   @nodeboot/context@2.6.0
    -   @nodeboot/engine@1.9.1
    -   @nodeboot/config@1.4.2

## 1.9.0

### Minor Changes

-   38d3d9e: Several server bugfixes + integration tests for all servers

### Patch Changes

-   239b1ab: prepareng for release
-   Updated dependencies
    -   @nodeboot/config@1.4.1
    -   @nodeboot/context@2.5.1
    -   @nodeboot/engine@1.9.0

## 1.8.0

### Minor Changes

-   9d7981e: Enabling serverless and other features

### Patch Changes

-   Updated dependencies
    -   @nodeboot/config@1.4.0
    -   @nodeboot/context@2.5.0
    -   @nodeboot/engine@1.8.0

## 1.7.8

### Patch Changes

-   066f8ea: Nodeboot official release from github actions. Several improvements and documentation
-   Updated dependencies
    -   @nodeboot/config@1.3.8
    -   @nodeboot/context@2.4.0
    -   @nodeboot/engine@1.7.0

## 1.7.7

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@2.3.0
    -   @nodeboot/config@1.3.7
    -   @nodeboot/engine@1.6.6

## 1.7.6

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@2.2.1
    -   @nodeboot/config@1.3.6
    -   @nodeboot/engine@1.6.5

## 1.7.5

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@2.2.0
    -   @nodeboot/config@1.3.5
    -   @nodeboot/engine@1.6.4

## 1.7.4

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@2.1.0
    -   @nodeboot/config@1.3.4
    -   @nodeboot/engine@1.6.3

## 1.7.3

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@2.0.0
    -   @nodeboot/config@1.3.3
    -   @nodeboot/engine@1.6.2

## 1.7.2

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.13.1
    -   @nodeboot/config@1.3.2
    -   @nodeboot/engine@1.6.1

## 1.7.1

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.13.0
    -   @nodeboot/engine@1.6.0
    -   @nodeboot/config@1.3.1

## 1.7.0

### Minor Changes

-   Upgrade typescript, fix eslint and fix aot openapi model generation

### Patch Changes

-   Updated dependencies
    -   @nodeboot/config@1.3.0
    -   @nodeboot/context@1.12.0
    -   @nodeboot/engine@1.5.0

## 1.6.0

### Minor Changes

-   Fix fastify dependency compatibility

## 1.5.0

### Minor Changes

-   Update dependencies

## 1.4.2

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.11.1
    -   @nodeboot/config@1.2.6
    -   @nodeboot/engine@1.4.1

## 1.4.1

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.11.0
    -   @nodeboot/engine@1.4.0
    -   @nodeboot/config@1.2.5

## 1.4.0

### Minor Changes

-   03bf326: Refactor actuator to support native HTTP server

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.10.0
    -   @nodeboot/config@1.2.4
    -   @nodeboot/engine@1.3.1

## 1.3.1

### Patch Changes

-   Updated dependencies
    -   @nodeboot/engine@1.3.0

## 1.3.0

### Minor Changes

-   Fix issue and improve actuator endpoints performance

## 1.2.5

### Patch Changes

-   Updated dependencies
    -   @nodeboot/engine@1.2.4

## 1.2.4

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.9.0
    -   @nodeboot/config@1.2.3
    -   @nodeboot/engine@1.2.3

## 1.2.3

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.8.0
    -   @nodeboot/config@1.2.2
    -   @nodeboot/engine@1.2.2

## 1.2.2

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.7.1
    -   @nodeboot/config@1.2.1
    -   @nodeboot/engine@1.2.1

## 1.2.1

### Patch Changes

-   Add health endpoint to the actuator endpoints list

## 1.2.0

### Minor Changes

-   Add health service and extend actuator to add health endpoints
-   Upgrade typescript to latest version 5.8.3

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.7.0
    -   @nodeboot/config@1.2.0
    -   @nodeboot/engine@1.2.0

## 1.1.12

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.6.0
    -   @nodeboot/config@1.1.8
    -   @nodeboot/engine@1.1.10

## 1.1.11

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.5.0
    -   @nodeboot/config@1.1.7
    -   @nodeboot/engine@1.1.9

## 1.1.10

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.4.1
    -   @nodeboot/config@1.1.6
    -   @nodeboot/engine@1.1.8

## 1.1.9

### Patch Changes

-   Updated dependencies
    -   @nodeboot/engine@1.1.7

## 1.1.8

### Patch Changes

-   Updated dependencies
    -   @nodeboot/engine@1.1.6

## 1.1.7

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.4.0
    -   @nodeboot/config@1.1.5
    -   @nodeboot/engine@1.1.5

## 1.1.6

### Patch Changes

-   Updated dependencies
    -   @nodeboot/engine@1.1.4
    -   @nodeboot/context@1.3.1
    -   @nodeboot/config@1.1.4

## 1.1.5

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.3.0
    -   @nodeboot/config@1.1.3
    -   @nodeboot/engine@1.1.3

## 1.1.4

### Patch Changes

-   Adding changesets
-   Updated dependencies
    -   @nodeboot/config@1.1.2
    -   @nodeboot/context@1.2.1
    -   @nodeboot/engine@1.1.2
