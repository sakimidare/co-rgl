import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '计算机组成原理（第 3 版）',
  description: '任国林 编著 · Markdown 电子版',
  cleanUrls: true,
  markdown: {
    math: true,
  },
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '开始阅读', link: '/ch01/' },
      { text: '完整目录', link: '/README' },
    ],
    sidebar: [
  {
    "text": "导览",
    "items": [
      {
        "text": "前言与目录",
        "link": "/00-前言与目录"
      }
    ]
  },
  {
    "text": "第 1 章 计算机系统概述",
    "collapsed": false,
    "items": [
      {
        "text": "本章导言",
        "link": "/ch01/"
      },
      {
        "text": "1.1 计算机的发展历程",
        "link": "/ch01/1.1-计算机的发展历程"
      },
      {
        "text": "1.2 计算机的硬件组成",
        "link": "/ch01/1.2-计算机的硬件组成"
      },
      {
        "text": "1.3 计算机系统的层次结构",
        "link": "/ch01/1.3-计算机系统的层次结构"
      },
      {
        "text": "1.4 计算机系统的工作过程",
        "link": "/ch01/1.4-计算机系统的工作过程"
      },
      {
        "text": "1.5 计算机的性能指标",
        "link": "/ch01/1.5-计算机的性能指标"
      },
      {
        "text": "习题 1",
        "link": "/ch01/习题-1"
      }
    ]
  },
  {
    "text": "第 2 章 数据的表示与运算",
    "collapsed": true,
    "items": [
      {
        "text": "本章导言",
        "link": "/ch02/"
      },
      {
        "text": "2.1 数据的编码",
        "link": "/ch02/2.1-数据的编码"
      },
      {
        "text": "2.2 数据的表示",
        "link": "/ch02/2.2-数据的表示"
      },
      {
        "text": "2.3 定点数的运算",
        "link": "/ch02/2.3-定点数的运算"
      },
      {
        "text": "2.4 浮点数的运算",
        "link": "/ch02/2.4-浮点数的运算"
      },
      {
        "text": "2.5 运算器的组成",
        "link": "/ch02/2.5-运算器的组成"
      },
      {
        "text": "习题 2",
        "link": "/ch02/习题-2"
      }
    ]
  },
  {
    "text": "第 3 章 存储系统",
    "collapsed": true,
    "items": [
      {
        "text": "本章导言",
        "link": "/ch03/"
      },
      {
        "text": "3.1 存储系统概述",
        "link": "/ch03/3.1-存储系统概述"
      },
      {
        "text": "3.2 半导体存储技术",
        "link": "/ch03/3.2-半导体存储技术"
      },
      {
        "text": "3.3 主存储器",
        "link": "/ch03/3.3-主存储器"
      },
      {
        "text": "3.4 高速缓冲存储器",
        "link": "/ch03/3.4-高速缓冲存储器"
      },
      {
        "text": "3.5 虚拟存储器",
        "link": "/ch03/3.5-虚拟存储器"
      },
      {
        "text": "习题 3",
        "link": "/ch03/习题-3"
      }
    ]
  },
  {
    "text": "第 4 章 指令系统",
    "collapsed": true,
    "items": [
      {
        "text": "本章导言",
        "link": "/ch04/"
      },
      {
        "text": "4.1 指令系统的组成",
        "link": "/ch04/4.1-指令系统的组成"
      },
      {
        "text": "4.2 操作数的存放方式",
        "link": "/ch04/4.2-操作数的存放方式"
      },
      {
        "text": "4.3 寻址方式",
        "link": "/ch04/4.3-寻址方式"
      },
      {
        "text": "4.4 机器语言编程示例",
        "link": "/ch04/4.4-机器语言编程示例"
      },
      {
        "text": "4.5 指令系统举例",
        "link": "/ch04/4.5-指令系统举例"
      },
      {
        "text": "习题 4",
        "link": "/ch04/习题-4"
      }
    ]
  },
  {
    "text": "第 5 章 中央处理器",
    "collapsed": true,
    "items": [
      {
        "text": "本章导言",
        "link": "/ch05/"
      },
      {
        "text": "5.1 CPU 的组成与工作流程",
        "link": "/ch05/5.1-CPU-的组成与工作流程"
      },
      {
        "text": "5.2 数据通路及控制器的组成",
        "link": "/ch05/5.2-数据通路及控制器的组成"
      },
      {
        "text": "5.3 单周期 CPU 的设计",
        "link": "/ch05/5.3-单周期-CPU-的设计"
      },
      {
        "text": "5.4 多周期 CPU 的设计",
        "link": "/ch05/5.4-多周期-CPU-的设计"
      },
      {
        "text": "5.5 异常及中断的处理",
        "link": "/ch05/5.5-异常及中断的处理"
      },
      {
        "text": "5.6 指令流水线技术",
        "link": "/ch05/5.6-指令流水线技术"
      },
      {
        "text": "习题 5",
        "link": "/ch05/习题-5"
      }
    ]
  },
  {
    "text": "第 6 章 输入/输出系统",
    "collapsed": true,
    "items": [
      {
        "text": "本章导言",
        "link": "/ch06/"
      },
      {
        "text": "6.1 总线",
        "link": "/ch06/6.1-总线"
      },
      {
        "text": "6.2 外部设备",
        "link": "/ch06/6.2-外部设备"
      },
      {
        "text": "6.3 主机与外设的联系",
        "link": "/ch06/6.3-主机与外设的联系"
      },
      {
        "text": "6.4 I/O 接口",
        "link": "/ch06/6.4-I-O-接口"
      },
      {
        "text": "6.5 I/O 的传送控制方式",
        "link": "/ch06/6.5-I-O-的传送控制方式"
      },
      {
        "text": "习题 6",
        "link": "/ch06/习题-6"
      }
    ]
  },
  {
    "text": "附录 A 数字逻辑电路基础",
    "collapsed": true,
    "items": [
      {
        "text": "本章导言",
        "link": "/ch07/"
      },
      {
        "text": "A.1 数字逻辑基础",
        "link": "/ch07/A.1-数字逻辑基础"
      },
      {
        "text": "A.2 组合逻辑电路",
        "link": "/ch07/A.2-组合逻辑电路"
      },
      {
        "text": "A.3 时序逻辑电路",
        "link": "/ch07/A.3-时序逻辑电路"
      },
      {
        "text": "A.4 半导体存储器",
        "link": "/ch07/A.4-半导体存储器"
      },
      {
        "text": "习题 A",
        "link": "/ch07/习题-A"
      }
    ]
  },
  {
    "text": "参考",
    "items": [
      {
        "text": "参考文献",
        "link": "/08-参考文献"
      }
    ]
  }
],
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一节',
      next: '下一节',
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '章节目录',
    darkModeSwitchLabel: '外观',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索教材内容',
            buttonAriaLabel: '搜索教材内容',
          },
          modal: {
            noResultsText: '未找到相关内容',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
  },
})
