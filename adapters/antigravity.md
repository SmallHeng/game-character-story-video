# 适配：Google Antigravity（IDE / CLI）

**怎么判断是这个环境**：你是 Antigravity 里的 agent（通常是 Gemini 模型），在用户的工作区里操作编辑器、终端和内置浏览器。

- **先跑环境检查**：`python3 scripts/check_env.py`，按提示补齐依赖。Antigravity 自带浏览器不能当渲染浏览器用，需要本机 Chrome 或 `python -m playwright install chromium`；可用 `CHROME_PATH` 指定。
- **工作目录**：在工作区下建 `video_work/<角色名>/`。
- **给用户看文案和分镜**：在对话里输出，或者写成 `video_work/xxx/storyboard_review.md` 让用户在编辑器里看；然后继续，不等确认。
- **严格按积木做**：优先只用 storyboard.json，不手写绘图代码；每写完 8–10 个镜头就跑 `python3 scripts/make.py video_work/xxx --check-only`，qa 报告里的 FAIL 全部修掉才继续。
- **看图对比**：打开 `qa/shotNN.jpg` 和 `references/reference_frames.jpg`，确认景别、密度、光影接近参考图。
- **长时间渲染**：终端命令可能超时，用 `make.py --range` 分批渲染（每批 6–8 个镜头），最后不带 `--range` 跑一次。
- **交付**：告诉用户成片和封面的完整路径。
- **安装位置**：工作区级 `<workspace>/.agents/skills/`（旧版 `.agent/skills/` 也认）；全局 `~/.gemini/antigravity/skills/`（CLI 可能用 `~/.gemini/skills/`）。有报告说全局技能不一定被自动发现，不触发时改装到工作区级，或者用 `/<技能名>` 手动调用。
