# zhdovelie.github.io

GitHub Pages 公开站点（`https://zhdovelie.github.io/`），静态文件直接托管在 `main` 分支根目录（已启用 `.nojekyll` 跳过 Jekyll 处理）。

## 站点目录

- `/`（[index.html](index.html)）：个人工程与交互作品导航主页
- `/imba/`：DOTA 2 IMBA 觉醒社区手册（`imba/index.html`）及配套 3D 觉醒练习场 / 对战（`imba/awakening.html`）
- `/moba/`：`moba-game-web` 统一浏览器端 3D MOBA 原型站点
  - `/moba/`：Dota 2 影魔中路 1v1
  - `/moba/dota1.html`：Dota 1 中路单挑
  - `/moba/classic/`：雾渡中路补刀练习
  - `/moba/lol/`：League of Legends 中路 1v1 沙盒
  - `/moba/awakening.html`：觉醒试炼 3D 对战与练习场
- `/archives/`、`/2021/`：保留的早期 Hexo 博客归档

## 更新发布流程

```sh
# 1. 重建 IMBA 图鉴（如需）
cd ~/Code/my/im-awakening
python3 build.py .cache/snapshot/valve

# 2. 构建并打包 moba-game-web（同步 awakening.html 到 ../im-awakening）
cd ~/Code/my/moba-game-web
pnpm run check
pnpm run package:awakening
pnpm exec vite build --base=/moba/ --outDir ~/Code/my/zhdovelie.github.io/moba --emptyOutDir

# 3. 同步静态路由和图鉴产物到 zhdovelie.github.io
cp ~/Code/my/zhdovelie.github.io/moba/index.html ~/Code/my/zhdovelie.github.io/moba/classic/index.html
cp ~/Code/my/zhdovelie.github.io/moba/index.html ~/Code/my/zhdovelie.github.io/moba/lol/index.html
cp ~/Code/my/im-awakening/index.html ~/Code/my/zhdovelie.github.io/imba/index.html
cp ~/Code/my/im-awakening/awakening.html ~/Code/my/zhdovelie.github.io/imba/awakening.html

# 4. 提交并推送
cd ~/Code/my/zhdovelie.github.io
git add -A && git commit -m "chore: update site" && git push origin main
```
