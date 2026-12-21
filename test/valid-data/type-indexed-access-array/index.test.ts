import { assertValidSchema } from "../../utils";
import { test } from "node:test";

test("valid-data - type-indexed-access-array", assertValidSchema("type-indexed-access-array", "MyObject"));
