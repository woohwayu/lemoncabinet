import { writeFile } from "node:fs/promises";

import { cssTokens } from "../dist/css-tokens.js";

function toKebabCase(value) {
  return value.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

function flattenTokens(object, path = []) {
  const result = [];

  for (const [key, value] of Object.entries(object)) {
    const nextPath = [...path, key];

    if (
      typeof value === "object" &&
      value !== null
    ) {
      result.push(
        ...flattenTokens(value, nextPath),
      );

      continue;
    }

    result.push({
      name: nextPath.map(toKebabCase).join("-"),
      value,
    });
  }

  return result;
}

const flattenedTokens = flattenTokens(cssTokens);

const declarations = flattenedTokens
  .map(
    ({ name, value }) =>
      `  --lc-${name}: ${value};`,
  )
  .join("\n");

const css = `:root {
${declarations}
}
`;

await writeFile(
  new URL("../dist/tokens.css", import.meta.url),
  css,
);