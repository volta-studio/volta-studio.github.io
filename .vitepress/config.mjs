import { defineConfig } from 'vitepress'
import baseConfig from 'vitepress-carbon/config'

export default defineConfig({
  extends: baseConfig,

  base: '/',

  lang: 'zh-CN',
  title: "VOLTA",
  description: "VOLTA文档中心",

  head: [
    ['link', { rel: 'icon', href: '/favicon-light.svg', media: '(prefers-color-scheme: light)' }],
    ['link', { rel: 'icon', href: '/favicon-dark.svg', media: '(prefers-color-scheme: dark)' }]
  ],

  themeConfig: {
    logo: {
      light: '/logo-light.svg',
      dark: '/logo-dark.svg',
    },
    siteTitle: false,

    nav: [
      { text: '首页', link: '/' },
      { text: 'VoltaOS NEXT', link: '/voltaos/' },
      { text: 'VoltaShell', link: '/voltashell/' }
    ],

    sidebar: {
      '/voltaos/': [
        {
          text: '基础内容',
          items: [
            { text: '概述', link: '/voltaos/' },
            { text: '快速开始', link: '/voltaos/guide' }
          ]
        },
        {
          text: '系统功能',
          items: [
            {
              text: '开始菜单',
              collapsed: true,
              items: [
                { text: '智能助手', link: '/voltaos/start-menu/assistant' }
              ]
            },
            {
              text: '应用',
              collapsed: true,
              items: [
                { text: '设置', link: '/voltaos/apps/settings' },
                { text: '终端', link: '/voltaos/apps/terminal' },
                { text: '软件包安装程序', link: '/voltaos/apps/package-manager' },
                { text: '记事本', link: '/voltaos/apps/notepad' }
              ]
            },
            { text: '启动项', link: '/voltaos/startup' }
          ]
        },
        {
          text: '开发工具',
          items: [
            {
              text: '外部开发应用',
              collapsed: true,
              items: [
                { text: '软件包生成器', link: '/voltaos/dev/package-generator' }
              ]
            }
          ]
        }
      ],
      
      '/voltashell/': [
        {
          text: '基础内容',
          items: [
            { text: '概述', link: '/voltashell/' },
            { text: '快速开始', link: '/voltashell/guide' }
          ]
        },
        {
          text: '核心功能',
          items: [
            { text: '文件命令', link: '/voltashell/file-commands' },
            {
              text: '端到端连接系统',
              collapsed: true,
              items: [
                { text: '云上冰川', link: '/voltashell/connection/cloud-glacier' },
                { text: '远程主机', link: '/voltashell/connection/remote-host' }
              ]
            }
          ]
        },
        {
          text: '源码',
          items: [
            { text: '全部源码展示', link: '/voltashell/source-code' }
          ]
        }
      ]
    },

    outline: { label: '本页目录' }, 
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '主题色',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',
    lastUpdatedText: '最后更新于',

    llms: {
      copyText: '复制为 Markdown',
      copiedText: '已复制！',
      viewMarkdownText: '查看 Markdown 源码',
      openInAIText: '在 {provider} 中打开'
    },

    socialLinks: [
      {
        icon: {
          svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36c-.036 1.51-.556 2.769-1.56 3.773s-2.262 1.524-3.773 1.56H5.333c-1.51-.036-2.769-.556-3.773-1.56S.036 18.86 0 17.35v-7.36c.036-1.511.556-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.921-1.92a1.116 1.116 0 0 1-.347-.854c0-.347.116-.641.347-.854.213-.231.506-.347.88-.347.373 0 .666.116.88.347l2.88 2.88h6.08l2.88-2.88c.213-.231.506-.347.88-.347.373 0 .666.116.88.347.231.213.347.507.347.854 0 .373-.116.667-.347.854l-1.92 1.92zm2.587 3.2H3.6c-.693 0-1.28.256-1.76.736s-.736 1.067-.736 1.76v7.36c0 .693.256 1.28.736 1.76s1.067.736 1.76.736h16.8c.693 0 1.28-.256 1.76-.736s.736-1.067.736-1.76v-7.36c0-.693-.256-1.28-.736-1.76s-1.067-.736-1.76-.736zm-12 2.4c.48 0 .88.16 1.2.48s.48.72.48 1.2v2.4c0 .48-.16.88-.48 1.2s-.72.48-1.2.48H6.8c-.48 0-.88-.16-1.2-.48s-.48-.72-.48-1.2v-2.4c0-.48.16-.88.48-1.2s.72-.48 1.2-.48h1.6zm8 0c.48 0 .88.16 1.2.48s.48.72.48 1.2v2.4c0 .48-.16.88-.48 1.2s-.72.48-1.2.48h-1.6c-.48 0-.88-.16-1.2-.48s-.48-.72-.48-1.2v-2.4c0-.48.16-.88.48-1.2s.72-.48 1.2-.48h1.6z"/></svg>'
        },
        link: 'https://space.bilibili.com/1520898137',
        ariaLabel: 'Bilibili'
      }
    ]
  }
})