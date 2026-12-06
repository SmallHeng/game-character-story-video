# 适配：其他 / 无法判断的 agent

- 先跑 `python3 scripts/check_env.py`，缺什么告诉用户怎么装。
- 工作目录用 `video_work/<角色名>/`。
- 只用 storyboard.json（积木），不手写绘图代码。
- 每批镜头写完跑 `python3 scripts/make.py <工作目录> --check-only`，FAIL 全部修掉。
- 渲染用 `make.py --range` 分批；最后不带 `--range` 跑一次。
- 交付时告诉用户文件路径；如果你有发文件的工具，就用它发给用户。
