# 连接远程主机

欢迎回来，本页为您介绍 VoltaShell 其中之一命令功能 **端到端连接系统连接远程主机**

### 一、功能概述

将 **本机 VoltaShell** 与 **其他在线主机** 互通，实现跨地区线上交流

**此功能为 **VoltaShell** 独占功能，**VoltaOS NEXT 的独立Shell** 未添加此功能*

### 二、功能实现

此连接功能依托 **Gandi数据库扩展** 以及**独立字符截取**实现

### 三、命令参考表

| 命令              | 说明                           | 示例                      |
| ----------------- | ------------------------------ | ------------------------- |
| `help -ssh`       | 查询远程主机相关命令           | `help -ssh`               |
| `ssh user@ip`     | 连接到某一台主机               | `ssh user@ip`             |
| `ssh sent "内容"` | 向已连接主机发送信息           | `ssh sent "Hello World!"` |
| `etec -f`         | 搜寻可被发现的主机             | `etec -f`                 |
| `etec -open`      | 打开端到端连接系统             | `etec -open`              |
| `etec -cloes`     | 关闭端到端连接系统             | `etec -cloes`             |
| `etec -w`         | 等待其他远程主机与本机建立连接 | `etec -w`                 |

**说真的，我自己有时都记不住这些命令*

### 四、使用示例

**示例：与一台主机建立连接并发送内容**

```VoltaShell
etec -open
```

```VoltaShell
etec -f
```

```VoltaShell
ssh user@1145145.vol
```

```VoltaShell
ssh sent "Hello!"
```

**1145145.vol为虚构主机号，实际并不能建立连接*

**执行后会与1145145建立连接并发送文字Hello！**

### 五、相关报错原因

```VoltaShell
[SSH]No host is connected
```

`-没有连接到任何主机`

```VoltaShell
[SSH]Unable to find the host
```

`-无法找到主机`

```VoltaShell
[ERROR]] The write content 'etec' is undefined or incorrectly defined.
```

`-命令etec未被定义`

```VoltaShell
[ERROR][ETEC] End-to-end connection service is in a closed state
```

`-未开启etec功能`


