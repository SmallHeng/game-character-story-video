# 适配：OpenAI Codex（CLI / IDE 扩展 / ChatGPT 桌面 App）

**怎么判断是这个环境**：你是 Codex，在用户的电脑或仓库里工作，有 shell 和文件编辑工具，没有 SendUserFile 这类工具。

- **先跑环境检查**：`python3 scripts/check_env.py`。缺什么就按提示装（Codex 可能需要用户批准装包和联网）。浏览器找不到时设置 `CHROME_PATH`，或运行 `python -m playwright install chromium`。
- **工作目录**：在用户当前项目下建 `video_work/<角色名>/`，所有中间文件和成片都放在这里，不要写到 skill 目录里。
- **给用户看文案和分镜**：直接在回复里输出（Markdown 表格），然后继续，不等确认，除非用户要求先审稿。
- **看图**：用你的图片查看能力打开 `qa/shotNN.jpg` 和 `references/reference_frames.jpg` 对比；如果你看不了图片，就完全依赖 `qa.py` 的报告，并且只用积木（storyboard.json），不手写镜头。
- **长时间渲染**：单条命令可能有超时限制，用分批渲染：
  `python3 scripts/make.py video_work/xxx --bgm bgm.mp3 --name 片名 --range 1-8`，再 `--range 9-16` …，最后不带 `--range` 跑一次完成拼接、混音和压缩。已渲染的镜头会自动跳过。
- **交付**：告诉用户成片的完整路径（`video_work/xxx/片名.mp4`）和封面 PNG 路径。
- **联网调研**：没有搜索工具或不能联网时，请用户提供角色资料（wiki 链接内容或文字），或者基于你已知的公开剧情写，并在文案消息里注明资料来源有限。
- **安装位置**：用户级 `~/.agents/skills/`，仓库级 `.agents/skills/`；装好后重启 Codex。用 `/skills` 或输入 `$` 选择技能。
