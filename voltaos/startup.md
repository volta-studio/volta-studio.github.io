# 启动项

欢迎回来，本页为您介绍 VoltaOS NEXT 自带系统功能 **启动项**

### 一、功能概述

引导启动不同的系统或功能

- ✅ 引导 VoltaOS NEXT
- ✅ 引导 独立Shell
- ⬜ 引导 维护系统

### 二、功能实现

独立角色克隆

### 三、呼出方式

在开机有 ***VoltaOS*** 的特殊艺术字样logo出现时，按下 ***F12*** 键即可呼出启动项界面。

### 四、Shell功能

**若您指的是 **VoltaShell**，那您来错地方了，请点击网站右上角 **VoltaShell** 以查看相关文档，或点击[这里](/voltashell/)。*

独立Shell无需 **VoltaOS NEXT** 启动即可使用，拥有更高权限。

#### **1.命令参考表**

| 命令                          | 说明                  | 示例                             |
| ----------------------------- | --------------------- | -------------------------------- |
| `help`                        | 获取独立Shell命令帮助 | `help`                           |
| `-v`                          | 查看系统版本          | `-v`                             |
| `file "文件名" -n`            | 新建文件              | `file "1.txt" -n`                |
| `file "文件名" -d`            | 删除文件              | `file "1.txt" -d`                |
| `file "文件名" -r`            | 读取并查看文件内容    | `file "1.txt" -r`                |
| `file "文件名" -w "写入内容"` | 向文件写入内容        | `file "1.txt" -w "Hello World!"` |
| `ls`                          | 列出当前全部文件      | `ls`                             |

#### **2.使用示例**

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

#### 3.相关报错原因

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

---

### 五、素材预览

![](.\startup.svg)
