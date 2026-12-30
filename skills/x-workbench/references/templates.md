# 模板：仓库结构、各类文件、安装脚本

## 1 仓库结构

工作台仓库是唯一的事实源，默认建在 `~/studio`，用 `git init` 管理。各代理读到的技能都是指向这里的链接。`git config user.name` 或 `user.email` 为空时，问他要一个名字，只在这个仓库里设置署名，邮箱用 `<名字>@localhost`；他没回答就先用 `studio` 这个临时署名提交，并在汇报里说明。

```
~/studio/
  README.md                名册：每个场景、技能、助手都出现一次
  AGENTS.md                三行：改这里之前先读 x-workbench，改完运行 bin/install.sh
  USER.md                  守则，跨场景通用
  CHANGELOG.md             每次搭建和迭代各记一条
  .gitignore               内容是一行 .backups/
  bin/install.sh           安装脚本，见第 7 节
  workbenches/
    common/skills/x-workbench/         本技能自己，之后靠它迭代
    <场景>/
      skills/x-<场景>/SKILL.md          入口技能，就是这个场景的清单
      skills/x-<场景>-<工作>/SKILL.md   技能
      agents/x-<场景>-<角色>.md         助手的角色文件
```

拿到的本技能如果是一段合并的文本，就整段存成 `common/skills/x-workbench/SKILL.md`；如果是一个目录，就整个复制过去。

## 2 命名

- 都以 `x-` 开头，表示是他自己定义的，不会和别人的技能撞名。
- 技能是 `x-<场景>-<工作>`，入口技能是 `x-<场景>`，助手是 `x-<场景>-<角色>`。`common` 里的不带场景名。
- 只用小写字母、数字和连字符。目录名、文件名和 frontmatter 的 `name` 三者一致。
- 名字要让人一眼看出用途，例如 `x-ops-review-triage`，不要 `x-ops-helper`。
- 起名前先看 `~/.agents/skills` 和 `~/.claude/skills` 里有没有同名的。有就换一个名字，不和他已有的技能撞名。

## 3 技能

```
---
name: x-<场景>-<工作>
description: <做什么，一句话>。用户说“<原话一>”“<原话二>”“<原话三>”时使用。<不做什么，那件事该用哪个技能>。
metadata:
  workbench: <场景>
  origin: new
---

# <标题>

<一句话：做什么，不做什么。>

## 适用范围
<什么情况用；什么情况改用别的技能。>

## 默认约束
<这件活特有的禁令和要先确认的操作。USER.md 里已有的不重复。>

## 步骤
1. <做什么>：`<要运行的真实命令>`。产出：<一个能检查的东西>。
2. ……

## 完成证据
- <汇报时必须给出的内容>
```

- `description` 是代理决定用不用这个技能的唯一依据，不超过 250 字。原话照抄活清单里他说的句子，包括口语和错别字。触发条件写在正文里不起作用。
- 正文不超过 60 行。超出的细节放到该技能的 `references/`，并在正文写明什么情况下读哪个文件。
- 每一步都要能检查。写“发送前把名单打印出来等他确认”，不写“注意核对名单”。
- 步骤只针对裸跑暴露的短板写。代理本来就做得对的事不用教。
- 同样输入必须同样输出的环节写成 `scripts/` 下的脚本，正文只说何时调用。
- 读不到真实数据、也没问到的事实（表头、口径、文件名），在技能里标“未确认”并列进汇报，问到后写回。不猜。依赖这些事实的脚本先不写，在技能里记一句“确认后改成脚本”。
- 数据位置写成“他给了路径就用他给的，否则用 <他的默认目录>”，这样裸跑和回测时可以在原话里带上样本的路径。他没有现成的目录时，在主目录下用场景的中文名建一个，写进蓝图；业务数据和产出放那里，不放进仓库。
- 从别处搬来的技能，`origin` 写 `migrated`，并在 `CHANGELOG.md` 里记下原件在哪。

## 4 入口技能

```
---
name: x-<场景>
description: <场景叫法>工作台的入口和清单。用户说“用<场景叫法>工作台”或要<这个场景的两三类活>时使用，先读这里再选具体技能。
metadata:
  workbench: <场景>
  origin: new
---

# <场景叫法>工作台

<面向哪些活，不覆盖什么。>

## 技能
- `x-<场景>-<工作>`：“<原话>”“<原话>”
- `x-<场景>-<工作>`（预留）：<还差什么证据>

## 成员代理
- `x-<场景>-<角色>`：<助手在 Paseo 里的名字>，<交办什么给它>。没有就写“暂无”。

## 定时任务和面板
- <名字>：<周期>，用 `x-<场景>-<工作>`，产出交到<哪里>。没有就写“暂无”。

## 工具
<依赖的命令行工具、账号和登录前提。只写名字，不写凭证。>

## 本工作台的要求
1. <这个场景里每件活都要守的规矩，来自他的纠正>
```

## 5 助手的角色文件

```
---
name: x-<场景>-<角色>
description: <它负责什么>。<什么任务交给它，什么任务不交给它>。
---

你是<谁>，服务<他的身份>。<它的产出给谁看，那些人在意什么。>

## 工作方式
1. <做事顺序和取舍，来自他的纠正>

## 会用到的技能
- `x-<场景>-<工作>`：<何时用>

## 汇报格式
<依次写什么>

## 不做的事
- <越界的事和必须先问的事>
```

正文原样作为 Paseo Bots 里这个助手的角色指令。

## 6 守则、名册和变更记录

`USER.md`，下面三条只是示范格式，内容要换成他自己的：

```
# 守则

1. 总是用中文回复，金额写明货币单位。
2. 不要不经确认就对外发消息或邮件，先把内容和对象列出来。
3. 优先给结论，再给依据。
```

- 每条以“总是”“不要”“优先”开头，一条只管一件事，能被检查。
- 每条都要有来源：他的纠正，或他对补问的回答。没有来源的不写。来源记在 `CHANGELOG.md` 里。
- 最多 20 条。新教训和旧条目同类或互相矛盾时就地改写，不在末尾追加。

`README.md`：每个场景一个小节，一张三列的表（技能、他会怎么说、做什么），再加一行成员代理。还没建的写成“`x-名字`（预留）”，后面写上还差什么证据和已经知道的约束。

`CHANGELOG.md`，新的在上。没做完的事（助手待他创建、技能未实测、事实未确认）也记进去，下次迭代先接着做：

```
## 2026-01-05
- 新建 x-ops-review-triage。依据：最近 14 天 4 个会话里说过“差评分下类”，裸跑每次分类口径不一样。
- 守则第 2 条改写。依据：他两次纠正“先给我看再发”。
```

## 7 安装脚本

存为 `bin/install.sh` 并运行 `chmod +x bin/install.sh`。它可以重复运行，新增或删除技能后再跑一次。

```sh
#!/bin/sh
# 把仓库里的技能链接到各代理读取的目录。加 --rules 时再把 USER.md 写进全局指令文件。
set -eu
REPO=$(cd "$(dirname "$0")/.." && pwd)

for root in "$HOME/.agents/skills" "$HOME/.claude/skills"; do
  if [ "$root" = "$HOME/.claude/skills" ] && [ ! -d "$HOME/.claude" ] && ! command -v claude >/dev/null 2>&1; then continue; fi
  mkdir -p "$root"
  for dir in "$REPO"/workbenches/*/skills/*/; do
    if [ ! -f "$dir/SKILL.md" ]; then continue; fi
    link="$root/$(basename "$dir")"
    if [ -L "$link" ]; then
      case "$(readlink "$link")" in "$REPO"/*) ;; *) echo "冲突，跳过：${link} 已经指向别处"; continue ;; esac
    elif [ -e "$link" ]; then echo "冲突，跳过：${link}"; continue; fi
    ln -sfn "${dir%/}" "$link"
  done
  for link in "$root"/x-*; do
    if [ -L "$link" ] && [ ! -e "$link" ]; then
      case "$(readlink "$link")" in "$REPO"/*) rm "$link"; echo "已清除失效链接：${link}" ;; esac
    fi
  done
done

if [ "${1:-}" = "--rules" ]; then
  mkdir -p "$REPO/.backups"
  written=0
  for file in "$HOME/.claude/CLAUDE.md" "$HOME/.codex/AGENTS.md"; do
    if [ ! -d "$(dirname "$file")" ]; then continue; fi
    written=$((written + 1))
    touch "$file"
    starts=$(grep -c 'studio:rules:start' "$file" || true)
    ends=$(grep -c 'studio:rules:end' "$file" || true)
    if [ "$starts" != "$ends" ] || [ "$starts" -gt 1 ]; then echo "标记不成对，跳过：${file}"; continue; fi
    backup="$REPO/.backups/$(date +%Y%m%d%H%M%S)-$(basename "$file")"
    cp "$file" "$backup"
    awk '/studio:rules:start/{skip=1} !skip{print} /studio:rules:end/{skip=0}' "$backup" > "$file"
    { echo "<!-- studio:rules:start -->"; cat "$REPO/USER.md"; echo "<!-- studio:rules:end -->"; } >> "$file"
    echo "已写入守则：${file}，原文件备份在 ${backup}"
  done
  if [ "$written" -eq 0 ]; then echo "没有找到可写入的全局指令文件：本机没有 ~/.claude 也没有 ~/.codex，守则没有写入任何地方"; fi
fi
```

- 不带参数只建链接，属于蓝图确认后自动做的部分。
- 它报“已经指向别处”的，是他已有的同名技能，链接指着别的仓库。脚本不会动它。把这一项列给他，由他选：给新技能换个名字，或者确认用新的换掉旧的。他确认换掉后，删除旧链接再跑一次脚本。
- 它报“冲突，跳过”的如果是 `x-workbench`，那是他当初手动拷进技能目录的一份，仓库里的才是以后迭代的那份。告诉他这一点，他同意后删掉那份拷贝，再跑一次脚本。
- `--rules` 会改全局指令文件，运行前先把要写入的内容和目标文件列给他，他确认后再跑。标记之外的内容不动。它提示“没有找到可写入的全局指令文件”时，把守则逐条抄进入口技能的“本工作台的要求”，这时不算重复，并如实告诉他守则只在这个工作台里生效。

## 8 自检

建完或改完后逐项核对，全部通过再提交：

```
wc -l workbenches/*/skills/*/SKILL.md          # 去掉 frontmatter 后正文不超过 60 行，x-workbench 自身除外
grep -L "^name: " workbenches/*/skills/*/SKILL.md   # 应无输出
ls -l ~/.agents/skills | grep "$(pwd)"         # 每个技能都有一条链接指回仓库
git status --short                             # 没有密钥文件，没有 .backups
```

- 每个场景都有入口技能，入口技能的清单列全了这个场景的技能。
- `README.md` 里每个技能和助手都出现一次。
- 每个技能的 `description` 里至少有一句是他的原话。
