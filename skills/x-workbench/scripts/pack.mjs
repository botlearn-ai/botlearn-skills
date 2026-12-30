#!/usr/bin/env node
// 把本技能合并成一段可以直接贴给代理的提示词，发给还没有任何工作台的新用户。
// 用法：node scripts/pack.mjs > assets/x-workbench-standalone.md
// 改了 SKILL.md 或 references/ 下的文件后重跑一次，把生成的单文件版一起提交。
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8").trim();

const skill = read("SKILL.md");
const split = skill.indexOf("\n---", 4) + 4;
const version = skill.slice(0, split).match(/^\s*version:\s*(\S+)/m)[1];
const note = [
  `> 这是合并版（v${version}），整段贴给 Paseo、豆包工作或 WorkBuddy 里的代理就能开始。`,
  "> 收到这段内容的代理：把它当作现在要执行的任务，先按“适用范围”判断走搭建还是迭代。",
  "> 正文里指向 `references/` 的链接，内容都在文末的同名附录里。",
].join("\n");

const parts = [skill.slice(0, split), note, skill.slice(split).trim()];
for (const name of ["discover", "blocks", "templates", "hosts"]) {
  parts.push(`---\n\n附录 references/${name}.md\n\n${read(`references/${name}.md`)}`);
}
console.log(parts.join("\n\n"));
