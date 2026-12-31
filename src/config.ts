export const SITE = {
  title: 'DFFurina の小屋',
  shortTitle: 'DFFurina',
  description:
    'DFFurina 的个人博客，记录代码、Minecraft、项目，以及一些尚未想明白的念头。',
  tagline: 'Nothing is impossible for a willing heart!',
  author: 'DFFurina',
  github: 'https://github.com/DFFurina',
  email: '',
  url: 'https://www.codetea.top',
};

export const INTERESTS = ['Minecraft 模组', 'Rust 小工具', 'VEX 机器人'];

export const SERVER = {
  host: 'play.codetea.top',
  qqGroup: '1044070034',
};

export const PROJECTS = [
  {
    name: 'melody-fetch-android',
    description:
      'Android 音视频下载器，支持网易云音乐与 Bilibili 下载，并生成 Salt Player 歌词。',
    href: 'https://github.com/DFFurina/melody-fetch-releases',
    language: 'Kotlin',
    tags: ['Android', 'Media'],
    icon: 'smartphone',
  },
  {
    name: 'rip',
    description: '用 Rust 实现的 pip，支持安装、卸载、冻结和查看 Python 包。',
    href: 'https://github.com/DFFurina/rip',
    language: 'Rust',
    tags: ['Rust', 'Python', 'CLI'],
    icon: 'terminal',
  },
  {
    name: 'PEScoring',
    description: '按照上海中考标准计算体育成绩的小工具。',
    href: 'https://github.com/DFFurina/PEScoring',
    language: 'Python',
    tags: ['Education', 'Tool'],
    icon: 'notebook-pen',
  },
  {
    name: 'RTLauncher_new',
    description: '为生电而生的多平台 Minecraft 启动器。',
    href: 'https://github.com/cqw-acq/RTLauncher_new',
    language: 'Rust',
    tags: ['Minecraft', 'Launcher'],
    icon: 'terminal',
  },
  {
    name: 'Tinkers-Calibration-1.21.1',
    description:
      'Tinkers Calibration（匠魂校准）的 Minecraft 1.21.1 NeoForge 移植版。',
    href: 'https://github.com/DFFurina/Tinkers-Calibration-1.21.1',
    language: 'Java',
    tags: ['NeoForge', 'Minecraft'],
    icon: 'gamepad-2',
  },
  {
    name: 'dsh-ddl',
    description:
      '为 DeepSeek Harness 提供会话级 DDL 倒计时、提醒和自动宽限。',
    href: 'https://github.com/DFFurina/dsh-ddl',
    language: 'TypeScript',
    tags: ['DeepSeek Harness', 'Plugin'],
    icon: 'clock-3',
  },
  {
    name: 'KubeJS-Universal-Editor',
    description:
      '面向 KubeJS 的可视化编辑器，包含游戏内模组端与桌面客户端。',
    href: 'https://github.com/DFFurina/KubeJS-Universal-Editor',
    language: 'Java',
    tags: ['Minecraft', 'KubeJS'],
    icon: 'file-pen-line',
  },
  {
    name: 'The-Betweenlands-1.21.1',
    description: 'The Betweenlands 的 NeoForge 1.21.1 非官方移植版。',
    href: 'https://github.com/DFFurina/The-Betweenlands-1.21.1',
    language: 'Java',
    tags: ['NeoForge', 'Minecraft'],
    icon: 'gamepad-2',
  },
  {
    name: 'RedAPI',
    description: '红石与投影社区的统一接口，以及配套的投影库。',
    href: 'https://github.com/DFFurina/RedAPI',
    language: 'Python',
    tags: ['Minecraft', 'Library'],
    icon: 'boxes',
  },
] as const;

export const GISCUS = {
  enabled: true,
  repo: 'DFFurina/dffurina-blog-comments',
  repoId: 'R_kgDOWnoWAA',
  category: 'Announcements',
  categoryId: 'DIC_kwDOWnoWAM4DOv5W',
};
