# 终端应用

欢迎回来，本页为您介绍 VoltaOS NEXT 自带系统应用 **终端**

终端是 VoltaOS NEXT 的命令行交互工具，依托 `rxFS` 文件扩展，支持文件管理、文本输出、应用唤起、系统信息查询等能力。

### 一、功能概述

- **文件系统读写管理（rxFS）**
- **打开系统/自定义应用**
- **查询系统版本信息**
- **控制台文本输出**
- **终端会话控制**

### 二、命令参考表

| 命令                         | 说明                 | 示例                                |
| ---------------------------- | -------------------- | ----------------------------------- |
| `-V`                         | 查看系统版本         | `-V`                                |
| `newfile "文件名"`           | 新建文件             | `newfile "1.txt"`                   |
| `delete "文件名"`            | 删除指定文件         | `delete "1.txt"`                    |
| `reading "文件名"`           | 读取并查看文件内容   | `reading "1.txt"`                   |
| `writing "内容" in "文件名"` | 向文件写入内容       | `writing "Hello World!" in "1.txt"` |
| `ls`                         | 列出当前全部文件     | `ls`                                |
| `print("文本")`              | 在终端打印文字       | `print("Hello")`                    |
| `flush`                      | 清空整个文件系统     | `flush`                             |
| `exit()`                     | 关闭、退出终端       | `exit()`                            |
| `openAPP "应用名称"`         | 打开指定应用（BETA） | `openAPP "设置/终端/自定义应用"`    |

> `flush` 命令会<mark>清空</mark> rxFS 内<mark>所有</mark>文件，<mark>操作不可恢复</mark>，请谨慎使用！

---

### 三、使用示例

#### 示例：创建文件并写入内容

```VoltaTerminal
newfile "note.txt"
```

```VoltaTerminal
writing "VoltaOS NEXT Test" in "note.txt"
```

```VoltaTerminal
reading "note.txt"
```

**执行后会新建 `note.txt`，写入文本并读取展示内容。**

#### 示例：查看版本 + 列出文件

```VoltaTerminal
-V
```

```VoltaTerminal
ls
```

### 四、常见问题

openAPP 打开失败

- 确认应用名称拼写正确，该功能仍处于 BETA 测试阶段

- 确认引号为英文双引号；终端不区分字母大小写

---

### 五、素材预览

![](./terminal1.svg)
