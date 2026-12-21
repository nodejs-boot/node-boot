# @nodeboot/starter-aws

## 1.7.2

### Patch Changes

-   ebe254b: The AWS clients no longer print `[object Object]`. The SDK logs one object per command (every SQS poll, every publish), and it was handed the application logger as is, whose console format prints a non-string message as `[object Object]` at `info`. The SDK now gets an adapter that writes those command logs as JSON at `debug`; its warnings and errors keep their level.

## 1.7.1

### Patch Changes

-   Updated dependencies
    -   @nodeboot/core@2.0.1

## 1.7.0

### Minor Changes

-   5db08ba: `@SqsListener` now works with any SQS queue, not only with messages delivered by SNS.

    -   Messages sent straight to the queue are passed to the handler as they are: `message` is the parsed body, `messageId` the SQS message id and `timestamp` its `SentTimestamp`. Before, every message that was not an SNS notification failed and stayed on the queue. SNS notifications are still unwrapped as before. A body that is not JSON is passed as a string instead of failing. The envelope also carries the received SQS message as `raw`.
    -   FIFO queues (`.fifo`) and local emulators (LocalStack, ElasticMQ) are accepted: a queue URL is any `http(s)` URL with the path `/<account id>/<queue name>`. A new `integrations.aws.sqs.endpoint` setting points the SQS client at an emulator.
    -   `@SqsListener(queueUrl, options)` takes consumer options: `batchSize`, `waitTimeSeconds`, `visibilityTimeout`, `pollingWaitTimeMs`, `handleMessageTimeout`, `terminateVisibilityTimeout`, `attributeNames`, `messageSystemAttributeNames`, `messageAttributeNames`.
    -   Listeners stop polling on application shutdown. `stopSqsListeners()`, `SqsListenerAdapter` and `SqsListenerOptions` are exported from the package root.

## 1.6.4

### Patch Changes

-   33e53cc: Documentation and examples now reflect that Nonna is Node-Boot's default dependency injection container.

    -   Examples no longer decorate the application class with `@EnableDI(Container)` or depend on `typedi`; `@EnableDI(container)` remains available for plugging in another container.
    -   The unused `typedi` dev dependency was removed. There is no runtime change.

-   Updated dependencies
    -   @nodeboot/context@2.6.0
    -   @nodeboot/core@2.0.0

## 1.6.2

### Patch Changes

-   cfe93fc: fix last release

## 1.6.1

### Patch Changes

-   239b1ab: prepareng for release
-   Updated dependencies
    -   @nodeboot/context@2.5.1
    -   @nodeboot/core@1.17.1

## 1.6.0

### Minor Changes

-   9d7981e: Enabling serverless and other features

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@2.5.0
    -   @nodeboot/core@1.17.0

## 1.5.9

### Patch Changes

-   066f8ea: Nodeboot official release from github actions. Several improvements and documentation
-   Updated dependencies
    -   @nodeboot/context@2.4.0
    -   @nodeboot/core@1.16.4

## 1.5.8

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@2.3.0
    -   @nodeboot/core@1.16.3

## 1.5.7

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@2.2.1
    -   @nodeboot/core@1.16.2

## 1.5.6

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@2.2.0
    -   @nodeboot/core@1.16.1

## 1.5.5

### Patch Changes

-   Updated dependencies
    -   @nodeboot/core@1.16.0

## 1.5.4

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@2.1.0
    -   @nodeboot/core@1.15.3

## 1.5.3

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@2.0.0
    -   @nodeboot/core@1.15.2

## 1.5.2

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.13.1
    -   @nodeboot/core@1.15.1

## 1.5.1

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.13.0
    -   @nodeboot/core@1.15.0

## 1.5.0

### Minor Changes

-   Upgrade typescript, fix eslint and fix aot openapi model generation

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.12.0
    -   @nodeboot/core@1.14.0

## 1.4.2

### Patch Changes

-   Updated dependencies
    -   @nodeboot/core@1.13.2

## 1.4.1

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.11.1
    -   @nodeboot/core@1.13.1

## 1.4.0

### Minor Changes

-   Add support for Application profiles

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.11.0
    -   @nodeboot/core@1.13.0

## 1.3.9

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.10.0
    -   @nodeboot/core@1.12.0

## 1.3.8

### Patch Changes

-   Updated dependencies
    -   @nodeboot/core@1.11.1

## 1.3.7

### Patch Changes

-   Updated dependencies
    -   @nodeboot/core@1.11.0

## 1.3.6

### Patch Changes

-   Updated dependencies
    -   @nodeboot/core@1.10.2

## 1.3.5

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.9.0
    -   @nodeboot/core@1.10.1

## 1.3.4

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.8.0
    -   @nodeboot/core@1.10.0

## 1.3.3

### Patch Changes

-   Updated dependencies
    -   @nodeboot/core@1.9.3

## 1.3.2

### Patch Changes

-   Updated dependencies
    -   @nodeboot/core@1.9.2

## 1.3.1

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.7.1
    -   @nodeboot/core@1.9.1

## 1.3.0

### Minor Changes

-   Upgrade typescript to latest version 5.8.3

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.7.0
    -   @nodeboot/core@1.9.0

## 1.2.3

### Patch Changes

-   Updated dependencies
    -   @nodeboot/core@1.8.1

## 1.2.2

### Patch Changes

-   Remove logger from SQS client (logging with listeners)

## 1.2.1

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.6.0
    -   @nodeboot/core@1.8.0

## 1.2.0

### Minor Changes

-   Add support for Application Feature Adapter lifecycle

### Patch Changes

-   Updated dependencies
    -   @nodeboot/context@1.5.0
    -   @nodeboot/core@1.7.0

## 1.1.0

### Minor Changes

-   Properly handle messages from SQS and unmarshall them

## 1.0.4

### Patch Changes

-   Fix bug with SQS listener adapter

## 1.0.3

### Patch Changes

-   Fix package import

## 1.0.2

### Patch Changes

-   Updated dependencies
    -   @nodeboot/core@1.6.1

## 1.0.1

### Patch Changes

-   First version of AWS starter package
-   Updated dependencies
    -   @nodeboot/context@1.4.1
    -   @nodeboot/core@1.6.0
