import {strict as assert} from "node:assert";
import {test} from "node:test";
import {sdkLogger} from "../src/config/sdkLogger";

test("SDK command objects are logged at debug as JSON, never as [object Object]", () => {
    const lines: string[] = [];
    const logger: any = {};
    for (const level of ["debug", "info", "warn", "error"]) logger[level] = (m: string) => lines.push(`${level}:${m}`);

    const sdk = sdkLogger(logger);
    sdk.info({commandName: "ReceiveMessageCommand", output: {}});
    sdk.warn("slow");

    assert.deepEqual(lines, ['debug:{"commandName":"ReceiveMessageCommand","output":{}}', "warn:slow"]);
});
