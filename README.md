# 自主刷题网页（单选题 + 多选题）

这是一个无需后端、可直接部署到 GitHub Pages 的刷题网页。

## 本地运行

直接用浏览器打开 `index.html` 即可。也可以使用 VS Code 的 Live Server。

## 题库文件

项目使用两个独立题库文件：

- `questions.js`：单选题，格式为 `question`、`options`、`answer`（一个数字索引）。
- `multiple-questions.js`：多选题，格式为 `question`、`options`、`answer`（正确选项索引数组）。

例如，多选题答案为 A、C、E 时，写作 `answer: [0, 2, 4]`。选项按 A、B、C、D、E 的顺序排列。

页面将两个题库合并后随机抽题；每一轮内每道题只出现一次，全部完成后重新洗牌。题干前会标注题型。单选题点击选项立即判分；多选题可勾选多个选项，点击“提交答案”后判分。

## 更新题库

替换对应的 `questions.js` 或 `multiple-questions.js` 后，将文件提交到 GitHub 仓库。两个文件都应与 `index.html` 位于同一目录。

## 发布到 GitHub Pages

1. 将项目文件全部上传到 GitHub repository 根目录。
2. 打开 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch**。
4. Branch 选择 `main`，目录选择 `/ (root)`，点击 **Save**。
5. 等待 Actions 中部署完成后访问网站。

## 当前版本功能

- 页面打开后立即显示第一题。
- 单选题和多选题混合随机抽取，一轮内不重复。
- 题干前标注“单选题”或“多选题”。
- 单选题选择后立即显示正误和正确答案。
- 多选题支持多项勾选，提交后显示正误、正确选项和所选错误项。
- 答题后显示“下一题”按钮。


## 题库文件

- `questions.js`：单选题题库
- `multiple-questions.js`：多选题题库
- `truefalse-questions.js`：判断题题库（`true` 表示对，`false` 表示错）

三类题目会在同一轮中随机混合出现，每轮每道题出现一次。更新时请将这三个题库文件、`app.js` 和 `index.html` 一并上传并提交。
