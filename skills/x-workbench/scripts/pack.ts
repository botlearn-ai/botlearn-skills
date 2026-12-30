#!/usr/bin/env bun
// 把本技能合并成一段可以直接贴给代理的提示词，发给还没有任何工作台的新用户。
// 用法：bun scripts/pack.ts | pbcopy
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const read = (path: string) => readFileSync(join(root, path), "utf8").trim();

const skill = read("SKILL.md");
const split = skill.indexOf("\n---", 4) + 4;
const note = [
  `> 这是合并版（${new Date().toISOString().slice(0, 10)}），整段贴给 Paseo、豆包工作或 WorkBuddy 里的代理就能开始。`,
  "> 收到这段内容的代理：把它当作现在要执行的任务，先按“适用范围”判断走搭建还是迭代。",
  "> 正文里指向 `references/` 的链接，内容都在文末的同名附录里。",
].join("\n");

const parts = [skill.slice(0, split), note, skill.slice(split).trim()];
for (const name of ["discover", "blocks", "templates", "hosts"]) {
  parts.push(`---\n\n附录 references/${name}.md\n\n${read(`references/${name}.md`)}`);
}
console.log(parts.join("\n\n"));
