# NOTES 讲义 PDF 生成规范

本目录存放离散数学与结构相关讲义，每份讲义由 Markdown 提纲 (.md) 和 LaTeX 源文件 (.tex) 组成，编译生成 PDF。

## 目录结构

```
NOTES/
  离散数学与结构/
    一.集合论/
      1.Zermelo-Fraenkel集合论.md     # 提纲（手动编写）
      1.Zermelo-Fraenkel集合论.tex   # LaTeX 源码（根据提纲生成）
      1.Zermelo-Fraenkel集合论.pdf   # 编译产物
      2.自然数.md                     # 提纲（手动编写）
      2.自然数.tex                    # LaTeX 源码（根据提纲生成）
      2.自然数.pdf                    # 编译产物
```

## 工作流

1. **用户编写提纲**：在对应章节目录下创建 `{序号}.{标题}.md`，用 Markdown 编写内容提纲（含待证明的定理、定义、证明思路等）。
2. **生成 LaTeX 讲义**：根据提纲内容，参考已有 `.tex` 文件的模板，生成完整的 LaTeX 讲义源文件。
3. **编译 PDF**：使用 `xelatex` 编译 LaTeX 源文件（需编译两次以处理交叉引用和目录）。

## LaTeX 模板规范

### 编译引擎与文档类

```latex
% !TEX program = xelatex
\documentclass[11pt,a4paper]{ctexart}
```

必须使用 **xelatex** 编译（支持中文），文档类为 **ctexart**（CTeX 中文文章类）。

### 必需宏包

```latex
\usepackage{amsmath,amssymb,amsthm}   % 数学环境
\usepackage{mathtools}                 % 数学增强
\usepackage{mathrsfs}                  % \mathscr 字体
\usepackage[a4paper,margin=2.5cm,top=2cm,bottom=2.5cm]{geometry}
\usepackage{fancyhdr}                  % 页眉页脚
\usepackage[skins]{tcolorbox}          % 彩色盒子
\usepackage{enumitem}                  % 列表增强
\usepackage{hyperref}                  % 超链接
\usepackage{cleveref}                  % 智能交叉引用
\usepackage{tikz-cd}                   % 交换图
\usepackage{booktabs}                  % 表格线
\usepackage[x11names]{xcolor}          % 颜色
\usepackage{titlesec}                  % 标题格式
\usepackage{fancyvrb}                  % 代码块
\usepackage{etoolbox}                  % 工具
```

### 颜色体系

保持统一的颜色方案（与已有讲义一致）：

| 用途 | RGB 值 |
|------|--------|
| 公理/主色调 | `(25,118,210)` 蓝色 |
| 定理/定义 | `(56,142,60)` 绿色 |
| 例子 | `(211,47,47)` 红色 |
| 注记 | `(255,143,0)` 橙色 |
| 证明 | `(94,53,177)` 紫色 |
| 探索/注记色 | `(0,131,143)` 青绿色 |
| 背景色 | `(248,249,250)` |
| 盒子背景 | `(245,245,252)` |

### 定理环境

统一使用 `\newtheoremstyle{mystyle}` 定义定理样式，然后定义：

- `theorem` — 定理（按 section 编号）
- `lemma` — 引理
- `corollary` — 推论
- `proposition` — 命题
- `definition` — 定义
- `example` — 例
- `remark` — 注记

### 彩色盒子

讲义中统一使用 5 种 tcolorbox 盒子：

| 盒子 | 用途 | 颜色主题 |
|------|------|----------|
| `axiombox` | 公理陈述 | 蓝色 |
| `importantbox` | 重要提醒（固定标题 "! 重要"） | 红色 |
| `explorebox` | 启发性探索、拓展内容 | 青绿色 |
| `historybox` | 数学史注记 | 橙色 |

### 页眉页脚

```latex
\pagestyle{fancy}
\fancyhead[L]{讲义标题（短）}
\fancyhead[R]{\leftmark}       % 当前 section 标题
\fancyfoot[C]{\thepage}
```

### 自定义命令

统一使用以下自定义命令：
- `\ZFC` → ZFC
- `\ZF` → ZF
- `\defeq` → 带 def 上标的等号
- `\powerset` → \mathscr{P}（幂集符号）
- `\omega` → 自然数集

### 标题页

每份讲义包含：
- 正标题（大号加粗）
- 副标题
- 简短描述
- 一句相关名言
- `\tableofcontents` 目录页

## 内容要求

### 1. 完全包含提纲内容

- 讲义必须覆盖提纲 `.md` 文件中的所有内容：定义、定理、证明、注记、例子等，不可遗漏。

- 纠正我写的一些缺失疏漏或者不严谨不符合约定习惯的表达。

### 2. 扩展衍生内容

在提纲基础上，适当扩展以下方面以开阔数学视野：
- 提纲明确提到要拓展了解的
- 提纲中略去的一些证明过程
- 相关概念的推广
- 与其它数学分支的联系
- 等价命题和多种证法的比较
- 直观解释和动机叙述
- 放在 `explorebox` 中

### 3. 数学史内容

适时插入数学史注记，包括：
- 关键人物的生平和贡献
- 重要发现的年代和背景
- 数学概念的演化过程
- 学派争议和思想转变
- 放在 `historybox` 中

### 4. 证明的动机叙述

**这是最高优先级的要求。** 每个证明之前必须说明：
- 为什么要证明这个命题？
- 证明策略的直觉来源是什么？
- 构造的"动机"——为什么想到这样构造？
- 证明中关键步骤背后的思想

格式：在 `\begin{proof}` 之后、具体推导之前，用 `\textbf{动机：}` 开头叙述。

### 5. 习题

每份讲义末尾应包含 8-12 道习题，涵盖：
- 基础验证题（直接应用定义）
- 中等推理题（组合使用定理）
- 综合思考题（联系多个概念）
- 拓展探索题（引导后续学习方向）

### 6. 进一步阅读

每份讲义末尾应列出 3-6 本进一步阅读的参考文献。

### 7.可以为了符合理解\逻辑顺序，对提纲顺序进行调整。要便于初学者学习。

## 排版惯例

- 中文正文，数学符号用英文
- 证明结束用 `\hfill $\square$`
- 定理、引理等交叉引用使用 `\label{thm:xxx}` 和 `\ref{thm:xxx}`
- 表格使用 `booktabs` 的 `\toprule`、`\midrule`、`\bottomrule`
- 行内数学用 `$...$`，独立公式用 `\[...\]` 或 `align*` 环境
- 重要的强调内容放在 `importantbox` 中

## 编译命令

```bash
cd "NOTES/离散数学与结构/一.集合论"
xelatex -interaction=nonstopmode "文件名.tex"
xelatex -interaction=nonstopmode "文件名.tex"  # 第二次运行解析交叉引用
```

编译后检查：
- 无 undefined references 警告
- 无 missing characters 警告
- 页数合理
- 目录和交叉引用正确
