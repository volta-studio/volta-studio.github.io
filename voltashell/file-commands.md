# 文件命令

欢迎回来，本页为您介绍 VoltaShell 其中之一命令功能 **文件命令**

### 一、功能概述

创建、删除、写入、加载存储在 **VoltaShell** 中的文件

### 二、功能实现

文件命令依托 **rxFS** 扩展以及**独立字符截取**实现功能

### 三、命令参考表

| 命令                          | 说明               | 示例                             |
| ----------------------------- | ------------------ | -------------------------------- |
| `help -file`                  | 查询文件相关命令   | `help -file`                     |
| `file "文件名" -n`            | 新建文件           | `file "1.txt" -n`                |
| `file "文件名" -d`            | 删除文件           | `file "1.txt" -d`                |
| `file "文件名" -r`            | 读取并查看文件内容 | `file "1.txt" -r`                |
| `file "文件名" -w "写入内容"` | 向文件写入内容     | `file "1.txt" -w "Hello World!"` |
| `ls`                          | 列出所有文件       | `ls`                             |

### 四、使用示例

**示例：创建文件并写入内容**

```VoltaShell
file "none.txt" -n
```

```VoltaShell
file "none.txt" -w "VoltaOS NEXT Test"
```

```VoltaShell
file "none.txt" -r
```

**执行后会新建 `note.txt`，写入文本并读取展示内容。**

### 五、相关报错原因

```VoltaShell
The index for this file does not exist
```

`-未索引到相关文件`

```VoltaShell
[ERROR]] The write content '-w' is undefined or incorrectly defined.
```

`-命令 -w 未被定义`

```VoltaShell
[ERROR]] The command 'file' is either undefined or invalidly defined
```

`-命令 file 未被定义`
