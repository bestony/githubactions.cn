import { existsSync } from 'node:fs';
import * as path from 'node:path';
import { defineConfig } from '@rspress/core';
import { pluginClientRedirects } from '@rspress/plugin-client-redirects';
import { pluginLlms } from '@rspress/plugin-llms';
import { pluginSitemap } from '@rspress/plugin-sitemap';
import alignImage from 'rspress-plugin-align-image';
import backToTop, {
  componentsPath as backToTopComponentsPath,
} from 'rspress-plugin-back-to-top';
import { pluginFontOpenSans } from 'rspress-plugin-font-open-sans';
import googleAnalytics from 'rspress-plugin-google-analytics';
import readingTime from 'rspress-plugin-reading-time';
import { pluginThirdParties } from 'rspress-plugin-third-parties/plugin';

const googleAnalyticsId = process.env.GA_MEASUREMENT_ID?.trim();
const backToTopComponentPath = path.join(
  backToTopComponentsPath,
  'Back2Top.tsx',
);
const backToTopPublishedComponentPath = path.join(
  backToTopComponentsPath,
  'Back2Top.jsx',
);
const backToTopPublishedStylesPath = path.join(
  backToTopComponentsPath,
  'Back2Top.less',
);
const backToTopStylesPath = path.join(__dirname, 'theme/back-to-top.css');
const backToTopAliases: Record<string, string> = {};

// The current npm artifact omits the source extensions referenced by its plugin.
if (
  !existsSync(backToTopComponentPath) &&
  existsSync(backToTopPublishedComponentPath)
) {
  backToTopAliases[backToTopComponentPath] = backToTopPublishedComponentPath;
}
if (!existsSync(backToTopPublishedStylesPath)) {
  backToTopAliases[backToTopPublishedStylesPath] = backToTopStylesPath;
}

const imageAlignmentFallbackPlugin = {
  name: 'image-alignment-fallback',
  globalStyles: path.join(__dirname, 'theme/image-alignment.css'),
};

if (process.env.NODE_ENV === 'production' && !googleAnalyticsId) {
  console.warn(
    '[rspress] Google Analytics is disabled. Set GA_MEASUREMENT_ID to enable it.',
  );
}

const plugins = [
  pluginClientRedirects(),
  pluginLlms(),
  pluginSitemap(),
  readingTime({ defaultLocale: 'en-US' }),
  backToTop(),
  pluginFontOpenSans(),
  alignImage(),
  imageAlignmentFallbackPlugin,
  // Keep global analytics in the dedicated plugin to avoid duplicate page views.
  pluginThirdParties(),
  ...(googleAnalyticsId
    ? [googleAnalytics({ id: googleAnalyticsId, anonymizeIP: true })]
    : []),
];

export default defineConfig({
  root: path.join(__dirname, 'docs'),
  lang: 'en',
  title: 'My Site',
  siteOrigin: 'https://githubactions.cn',
  icon: '/rspress-icon.png',
  logo: {
    light: '/rspress-light-logo.png',
    dark: '/rspress-dark-logo.png',
  },
  builderConfig: {
    resolve: {
      alias: backToTopAliases,
    },
  },
  plugins,
  themeConfig: {
    llmsUI: true,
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
