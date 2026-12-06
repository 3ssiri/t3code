// Converts between GT v12 message trees and ICU strings, so the Arabic tools keep checking
// and translating ICU text. A tree is a string, or an array of strings, the plural count `0`,
// and argument arrays `[name]` / `[name, type, { option: tree }]`. JSX entries hold objects.

export function isMessageTree(value) {
  if (typeof value === "string") return true;
  if (!Array.isArray(value)) return false;
  return value.every((part) => typeof part === "string" || part === 0 || Array.isArray(part));
}

const escapeText = (text, inPlural) => {
  const quoted = text.replace(/'/g, "''").replace(/[{}]/g, (c) => `'${c}'`);
  return inPlural ? quoted.replace(/#/g, "'#'") : quoted;
};

export function treeToIcu(tree, inPlural = false) {
  if (typeof tree === "string") return escapeText(tree, inPlural);
  return tree
    .map((part) => {
      if (typeof part === "string") return escapeText(part, inPlural);
      if (part === 0) return "#";
      const [name, type, options] = part;
      if (type === undefined) return `{${name}}`;
      if (options === undefined) return `{${name}, ${type}}`;
      const plural = type === "plural" || type === "selectordinal";
      const body = Object.entries(options)
        .map(([key, value]) => `${key} {${treeToIcu(value, plural)}}`)
        .join(" ");
      return `{${name}, ${type}, ${body}}`;
    })
    .join("");
}

export function icuToTree(message) {
  let i = 0;
  const ws = () => {
    while (/\s/.test(message[i])) i++;
  };
  const ident = () => {
    ws();
    let out = "";
    while (i < message.length && !/[\s,}]/.test(message[i])) out += message[i++];
    ws();
    return out;
  };
  const normalize = (parts) =>
    parts.length === 0 ? "" : parts.length === 1 && typeof parts[0] === "string" ? parts[0] : parts;

  function parseMessage(inPlural) {
    const parts = [];
    let text = "";
    const flush = () => {
      if (text) parts.push(text);
      text = "";
    };
    while (i < message.length) {
      const c = message[i];
      if (c === "'") {
        const next = message[i + 1];
        if (next === "'") {
          text += "'";
          i += 2;
          continue;
        }
        if (next === "{" || next === "}" || (inPlural && next === "#")) {
          i++;
          while (i < message.length && message[i] !== "'") text += message[i++];
          i++;
          continue;
        }
      }
      if (c === "}") break;
      if (c === "{") {
        flush();
        parts.push(parseArgument());
        continue;
      }
      if (c === "#" && inPlural) {
        flush();
        parts.push(0);
        i++;
        continue;
      }
      text += c;
      i++;
    }
    flush();
    return parts;
  }

  function parseArgument() {
    i++;
    const name = ident();
    if (message[i] === "}") {
      i++;
      return [name];
    }
    if (message[i] !== ",") throw new Error(`malformed argument at ${i}: ${message}`);
    i++;
    const type = ident();
    if (message[i] === "}") {
      i++;
      return [name, type];
    }
    i++;
    const plural = type === "plural" || type === "selectordinal";
    const options = {};
    ws();
    while (message[i] !== "}") {
      const key = ident();
      if (message[i] !== "{") throw new Error(`expected "{" at ${i}: ${message}`);
      i++;
      options[key] = normalize(parseMessage(plural));
      i++;
      ws();
      if (i >= message.length) throw new Error(`unclosed argument: ${message}`);
    }
    i++;
    const sorted = {};
    for (const key of Object.keys(options).sort()) sorted[key] = options[key];
    return [name, type, sorted];
  }

  const parts = parseMessage(false);
  if (i < message.length) throw new Error(`unbalanced "}" at ${i}: ${message}`);
  return normalize(parts);
}
