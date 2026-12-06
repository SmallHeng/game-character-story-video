# 适配：Claude（claude.ai / Claude 桌面 App / Claude Code）

**怎么判断是这个环境**：你有 SendUserFile / SendUserMessage 工具，或者运行在 Claude Code 里（有 Bash / Read / Write，系统提示里称你为 Claude）。

- **给用户看文案和分镜**：claude.ai 里用 SendUserMessage 发一条完整消息，然后继续干活，不等确认。Claude Code 里直接在回复里输出。
- **看图**：用 Read 打开 `checks/contact.jpg`、`qa/shotNN.jpg`、`references/reference_frames.jpg`。
- **长时间渲染**：用后台运行（Bash 的 run_in_background），前台每次 `sleep` 不超过 10 分钟再看日志。不要结束回复，否则后台进程会在几分钟内被停掉。也可以用 `make.py --range` 分批渲染。
- **交付**：claude.ai 里用 SendUserFile 发成片 mp4、scene.html（和封面 PNG）。如果用户连了电脑上的文件夹（get_device_info → connectedFolders），再用 device_commit_files 直接存进去，并告诉他路径。Claude Code 里直接告诉用户输出文件的路径。
- **封面**：会话里有 Design 类型时，按规则建一个可编辑画布（1080×1440 一个画板），同时出 PNG。
- **下载问题**：用户问怎么下载时，告诉他点文件卡片上的下载图标；卡片上找不到下载按钮的话，可以在桌面 App 的“+”菜单里“Add folder”，你直接存进去。
- **看不到的东西**：你看不到其他对话里的附件，用户提到时请他在当前对话重新发。
- **安装位置**：Claude Code 是 `~/.claude/skills/`（项目级为 `.claude/skills/`）；claude.ai 从设置里上传 .skill 文件。
