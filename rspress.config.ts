import * as path from 'node:path';
import { defineConfig } from '@rspress/core';

export default defineConfig({
  root: path.join(__dirname, 'docs'),
  lang: 'en',
  title: 'My Site',
  icon: '/rspress-icon.png',
  logo: {
    light: '/rspress-light-logo.png',
    dark: '/rspress-dark-logo.png',
  },
  themeConfig: {
    footer: {
      message:
        '本站（githubactions.cn）为个人技术经验分享博客，非 GitHub 官方网站，与 GitHub Inc. 及微软无任何关联。“GitHub” 及 “GitHub Actions” 商标归 GitHub Inc. 所有。',
    },
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/web-infra-dev/rspress',
      },
    ],
  },
});
