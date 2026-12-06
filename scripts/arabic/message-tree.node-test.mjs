import * as NodeTest from "node:test";
import * as NodeAssert from "node:assert/strict";
import { icuToTree, treeToIcu } from "./message-tree.mjs";

const PLURAL = [
  "Closed ",
  [
    "count",
    "plural",
    { few: [0, " طلبات"], one: "طلب واحد", other: [["count"], " طلب '{x}'"], zero: "لا شيء" },
  ],
  ["kind", "select", { other: "", pr: "!" }],
];

NodeTest.test("trees survive a round trip through ICU", () => {
  for (const tree of [PLURAL, "it's {literal}", ["Open ", ["name"]], "#1 is not a count"])
    NodeAssert.deepEqual(icuToTree(treeToIcu(tree)), tree);
});

NodeTest.test("ICU options come back sorted like GT writes them", () => {
  NodeAssert.deepEqual(icuToTree("{n, plural, other {# files} one {# file} =0 {none}}"), [
    ["n", "plural", { "=0": "none", one: [0, " file"], other: [0, " files"] }],
  ]);
});
