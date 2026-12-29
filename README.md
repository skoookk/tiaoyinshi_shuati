# 自主刷题网页（单项选择题骨架）

这是一个无需后端、可直接部署到 GitHub Pages 的单项选择题练习网页。

## 本地运行

直接用浏览器打开 `index.html` 即可。也可以使用 VS Code 的 Live Server。

## 修改题库

编辑 `questions.js` 中的 `questionBank`。每道题的格式：

```js
{
  question: "题干内容",
  options: ["选项 A", "选项 B", "选项 C", "选项 D"],
  answer: 1, // 正确选项的索引：0、1、2、3
  explanation: "可选的答案解析"
}
```

每道题需要四个选项。题目会随机抽取；同一轮中不会重复，题库全部抽完后会重新洗牌。

## 发布到 GitHub Pages

1. 在 GitHub 新建一个 repository。
2. 将这四个文件（`index.html`、`style.css`、`app.js`、`questions.js`）以及 `README.md` 上传到仓库根目录。
3. 打开仓库 **Settings → Pages**。
4. 在 **Build and deployment** 中选择 **Deploy from a branch**。
5. Branch 选择 `main`，目录选择 `/ (root)`，点击 **Save**。
6. 等待部署完成，GitHub Pages 会提供网页地址。

## 当前版本功能

- 打开页面自动显示第一题。
- 每题固定显示四个选项。
- 选择后锁定选项，正确项显示绿色；选错时所选项显示红色，同时正确答案显示绿色。
- 作答后出现“下一题”按钮。
- 题目随机抽取，一轮内不重复。
- 支持可选的答案解析。
