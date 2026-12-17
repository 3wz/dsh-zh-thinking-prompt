# dsh-zh-thinking-prompt

在 DSH 的 System Prompt 顶部注入一条全局规则，要求模型全程使用简体中文思考。

## 效果

- 以 section `custom:zh-thinking`、`order: -900` 注入，位于 `harness:identity`（-1000）之后，`deployment:persona-prefix`（0）与所有第一方指导之前。
- 宿主层注册、预设作用域继承，对 standard / ptc 等所有预设生效。
- 仅对新开的会话生效；已有会话保持原来的 System Prompt 快照。
- 这是提高权重的软指令，不保证模型永不漂移。

## 安装

从 npm 安装：

```powershell
dsh plugin --profile desktop add dsh-zh-thinking-prompt
```

本地安装：DSH 的 Plugins 页面选择 **Add plugin → 本地目录**，指向本仓库目录；或由 agent 调用：

```
plugin_manager install_bundle  target = <本仓库绝对路径>
```

安装后在 Plugins 列表确认 `zh-thinking-prompt` 为 `enabled / active`，然后新建会话验证。

## 验证

新开一个会话，发一个需要多步推理的普通中文任务（不要提「中文」二字），展开回复的「思考 / Thinking」区域，看推理过程是否为简体中文。

## 文件

- `index.js`：插件主体，调用 `ctx.systemPrompt.section()` 注册 section。
- `cordis.patch.yml`：宿主层插入插件行的 bundle 补丁。
- `locale/*.json`：Plugins 列表显示的中英文标题与描述。
- `icon.svg`：插件图标。

## License

MIT
