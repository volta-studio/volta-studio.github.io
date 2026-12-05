# 连接云上冰川

欢迎回来，本页为您介绍 VoltaShell 其中之一命令功能 **端到端连接系统连接云上冰川**

### 一、功能概述

将 **VoltaShell** 连接到 **云上冰川** 的数据库，实现跨作品取件

### 二、功能实现

此连接功能依托 **Gandi数据库连接** 以及**独立字符截取**实现

### 三、命令参考表

| 命令           | 说明                                               | 示例                   |
| -------------- | -------------------------------------------------- | ---------------------- |
| `help -ssh`    | 查询远程主机相关命令                               | `help -ssh`            |
| `ssh user@ip`  | 连接到某一台主机                                   | `ssh user@gitc.clouds` |
| `etec -f`      | 搜寻可被发现的主机                                 | `etec -f`              |
| `help -gitc`   | 获取有关云上冰川的帮助(仅在连接云上冰川主机后生效) | help -gitc             |
| `"XXXXXX" -PU` | 云上冰川取件                                       | `"629996" -PU`         |

**端到端连接系统即 **End-to-end Connection System**，命令 **etec** 就是其首字母缩写*

### 四、使用示例

**示例：与云上冰川建立连接并取件**

```VoltaShell
etec -f
```

```VoltaShell
ssh user@gitc.clouds
```

```VoltaShell
"629996" -PU
```

**执行后会与云上冰川建立连接并取出一个文件。**

### 五、相关报错原因

```VoltaShell
[GITC.Clouds]This file does not exist, or the retrieval code is incorrect, or it is encrypted, or password-protected, or not made public
```

翻译:[GITC.Clouds] 该文件不存在，或者提取码错误，或者文件已加密、设有密码保护，或者未          对外公开

`-翻译如上，请自行理解`

```VoltaShell
[ERROR]] Command format error
```

`-命令格式错误`

```VoltaShell
[ERROR] Unknown command
```

`-未知命令`
