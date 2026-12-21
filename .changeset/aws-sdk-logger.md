---
"@nodeboot/starter-aws": patch
---

The AWS clients no longer print `[object Object]`. The SDK logs one object per command (every SQS poll, every publish), and it was handed the application logger as is, whose console format prints a non-string message as `[object Object]` at `info`. The SDK now gets an adapter that writes those command logs as JSON at `debug`; its warnings and errors keep their level.
