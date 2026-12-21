import {Logger} from "winston";

const text = (args: unknown[]) =>
    args.map(arg => (typeof arg === "string" ? arg : JSON.stringify(arg) ?? String(arg))).join(" ");

/**
 * The logger handed to AWS SDK clients. The SDK logs one object per command (`{clientName, commandName, input,
 * output, metadata}`) at `info`; the application logger prints a non-string message as `[object Object]`, and a
 * line for every SQS poll would flood `info`. Command logs go to `debug` as JSON; SDK warnings and errors keep
 * their level.
 */
export function sdkLogger(logger: Logger) {
    return {
        trace: (...args: unknown[]) => logger.debug(text(args)),
        debug: (...args: unknown[]) => logger.debug(text(args)),
        info: (...args: unknown[]) => logger.debug(text(args)),
        warn: (...args: unknown[]) => logger.warn(text(args)),
        error: (...args: unknown[]) => logger.error(text(args)),
    };
}
