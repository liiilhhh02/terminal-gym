# Terminal Gym

在线练习 Linux 命令行，在浏览器中模拟 Bash 和 Zsh，无需安装。灵感来自 [CMD Challenge](https://cmdchallenge.com/)，使用独立绘制的像素图标和自行编写的模拟器。
 
[中文在线练习](https://liiilhhh02.github.io/terminal-gym/) · [Practice Linux commands in English](https://liiilhhh02.github.io/terminal-gym/en/)

## v0.6 · 命令百科

[中文命令百科](https://liiilhhh02.github.io/terminal-gym/commands/) · [Command reference](https://liiilhhh02.github.io/terminal-gym/en/commands/) · [版本路线图](ROADMAP.md)

搜索 12 个常用命令，填入示例后按 Enter，在独立的模拟终端中完成小练习。练习区刷新即重置，不写入主线进度。新增的 awk 仅支持单字段输出与单字符分隔符，sed 支持字面替换和按行打印。完整脚本、正则替换和原地编辑不在本版范围内。

### Linux 命令行教程

- [用 pwd、ls、cd 和 cat 读取文件](https://liiilhhh02.github.io/terminal-gym/guides/linux-files/)
- [用 grep 和管道统计匹配行数](https://liiilhhh02.github.io/terminal-gym/guides/grep-pipes/)
- [区分 > 覆盖和 >> 追加](https://liiilhhh02.github.io/terminal-gym/guides/shell-redirection/)

### 发布

修改首页模板 `home.template.html` 、教程 `guides.js` 或词条 `dist/book.js` 后运行 `node build.js`。它会生成双语 HTML、页面元数据和 [sitemap.xml](https://liiilhhh02.github.io/terminal-gym/sitemap.xml)，并在模拟终端内验证示例。随后执行 `node test.js`、`node test-ui.cjs` 和 `node test-book.js`。

GitHub Pages 使用 gh-pages 分支根目录。发布时将 dist/ 的内容放到该分支根目录，保留 .nojekyll。

打开 dist/index.html 即可使用。无需安装依赖、启动服务或联网。部署时把 dist 目录中的文件放到任意静态网站根目录。
运行测试需要 Node.js 18 或更新版本，执行上述三组测试。

## 练习

三章共 30 关。入门章熟悉文件与管道，救助站值班章用登记表和夜班日志练习筛选、备份与交接。小镇邮局章用重定向和连续命令完成一趟投递。

输入 echo hello world，按回车提交，再按一次回车进入下一关。可点顶部徽章选关。同章首次进入下一关时继承上一关已完成的文件，并从主目录开始。回访时恢复该关自己的存档。跳关和重置有独立初始文件。存档使用浏览器 localStorage，不跨设备同步。刷新页面清空命令历史。
连续按 Tab 轮选命令与路径，Shift+Tab 反向轮选，Esc 恢复输入。选中目录后按 / 查看下一级候选。回车执行当前命令。上下键回看历史，Ctrl+A/E 移动，Ctrl+U 清空输入，Ctrl+L 清屏。

## 搜索和速查

按 Ctrl+K / ⌘K 或输入 `help`。用命令名或中英文关键词搜索，例如 `help 复制`、`help rename`。上下键选择，回车填入，再按回车才执行。Esc 退出。

`tldr grep` 直接在终端显示简明用法。示例由本项目编写，可离线查阅。切换 Shell 后，命令搜索、补全和速查会一起更新。试试 zsh 的 `whence ls` 和 Bash 的 `compgen -c pr`。

## v0.5

- v0.2 支持 > 覆盖、>> 追加、&& 成功后继续、分号顺序执行、末段路径的 * 和 ?、cd -、man、Ctrl+R 历史搜索及 Ctrl+C 取消输入。
- v0.3 Playground 有独立的模拟文件系统，输入 nano 文件名打开文本编辑器。用 Ctrl+S 或保存按钮写入。
- v0.4 刷新恢复目录和文件。重置只影响所选关卡或 Playground。浏览器禁用存储或空间不足时会提示。
- v0.5 增加小镇邮局。遇到报错可展开“为什么？”查看本地规则生成的解释。点击建议只会填入输入框。

在 Playground 试试下面的命令。

```sh
echo morning > shift.txt && echo evening >> shift.txt
cat shift.txt
find ~ -name "*.txt"
cut -d " " -f 1 ~/pets.txt | sort | uniq -c
grep -i luna ~/pets.txt
```


## 实现

- dist/index.html 和 style.css 提供终端布局。原生 input 负责编辑和输入法，叠加文本层负责高亮和灰字提示。
- dist/app.js 处理界面与状态。zsh 模拟历史建议、命令高亮和 la、.. 别名。bash 使用传统提示符，两者共享基础命令和当前目录。
- dist/catalog.js 维护双语说明、示例与各模式可用的命令。
- dist/shell.js 解析引号和简单管道，基于 Map 模拟目录和文件。文件数据保存在本地，不执行系统命令。
- dist/levels.js 每一关由标题、说明、提示、参考命令和判定函数组成。添加关卡时同步更新 app.js 的图标和关卡总数。

这是教学用命令子集。没有真实 PTY、插件加载、脚本、完整 Shell 语法、完整变量展开或交互式程序。grep 使用字面匹配。nano 是简化的文本编辑器。界面命令 help、nano、clear、history、bash、zsh 需独立执行。仅用于练习，请勿输入真实凭据。
