import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Canonical site + project identifiers, used for SEO + AI/LLM discoverability.
// This is the documentation subsite, served at curbox.app/docs/.
const SITE_URL = 'https://curbox.app/docs/';
const REPO_URL = 'https://github.com/curbox-app/curbox-android';
const DOCS_REPO_URL = 'https://github.com/curbox-app/docs';
const SITE_DESCRIPTION =
  'Curbox is a free, open-source (FOSS) Android app for reducing screentime and building healthier digital habits. It blocks or slows down distracting apps, short-form video (Reels/Shorts), and websites — entirely on-device, with no internet permission and no data collection.';

// Site-wide structured data (schema.org JSON-LD) emitted on every documentation
// page so search engines and AI answer engines can identify the project, its
// license, and where to download it.
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}#organization`,
      name: 'Curbox',
      url: SITE_URL,
      logo: `${SITE_URL}favicon.svg`,
      sameAs: [REPO_URL],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      url: SITE_URL,
      name: 'Curbox',
      description: SITE_DESCRIPTION,
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}#app`,
      name: 'Curbox',
      operatingSystem: 'Android',
      applicationCategory: 'UtilitiesApplication',
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      downloadUrl: `${REPO_URL}/releases/latest`,
      author: { '@id': `${SITE_URL}#organization` },
      isAccessibleForFree: true,
      license: 'https://www.gnu.org/licenses/gpl-3.0.html',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  ],
};

// The sidebar. Groups follow what a person wants to do, in the order a new
// user meets them. Every slug that the Curbox app links to must stay valid:
// focus/focus-mode, reducers/{overview,app-pause,auto-dnd,grayscale,
// hide-ui-elements,mindful-messages,settings-change-delay,tamper-protection,
// video-counter} and usage/usage-stats.
export const sidebar = [
  {
    label: 'Start here',
    items: [
      { label: 'Quick start', slug: 'getting-started/quick-start' },
      { label: 'What is Curbox', slug: 'getting-started/what-is-curbox' },
      { label: 'Install Curbox', slug: 'getting-started/install' },
      { label: 'Set up Curbox', slug: 'getting-started/setup' },
      { label: 'Find your way around', slug: 'getting-started/find-your-way' },
      { label: 'Make your first block', slug: 'getting-started/first-block' },
      { label: 'Words in this guide', slug: 'getting-started/words' },
    ],
  },
  {
    label: 'Block apps and content',
    items: [
      { label: 'All blocking tools', slug: 'reducers/overview' },
      { label: 'Block apps', slug: 'reducers/app-pause' },
      { label: 'Block websites', slug: 'reducers/keyword-blocker' },
      { label: 'Block reels and shorts', slug: 'reducers/short-form-video' },
      { label: 'Hide parts of apps', slug: 'reducers/hide-ui-elements' },
      { label: 'UI Hider scripts', slug: 'reducers/ui-hider-scripts' },
    ],
  },
  {
    label: 'Getting back in',
    items: [
      { label: 'The warning screen', slug: 'unlock-challenges/overview' },
      { label: 'Ask a friend', slug: 'unlock-challenges/ask-a-friend' },
    ],
  },
  {
    label: 'Focus',
    items: [
      { label: 'Focus mode', slug: 'focus/focus-mode' },
      { label: 'Beats, timelapse and cards', slug: 'focus/focus-extras' },
      { label: 'Focus stats and NFC tags', slug: 'focus/focus-stats' },
    ],
  },
  {
    label: 'Gentle nudges',
    items: [
      { label: 'Nudges', slug: 'reducers/nudges' },
      { label: 'Mindful messages', slug: 'reducers/mindful-messages' },
      { label: 'Short video counter', slug: 'reducers/video-counter' },
      { label: 'Grayscale', slug: 'reducers/grayscale' },
      { label: 'Auto DND', slug: 'reducers/auto-dnd' },
      { label: 'Scheduled notifications', slug: 'reducers/scheduled-notifications' },
      { label: 'Sip & Stretch', slug: 'reducers/sip-and-stretch' },
      { label: 'Urge surfing', slug: 'reducers/urge-surfing' },
    ],
  },
  {
    label: 'See your time',
    items: [
      { label: 'Usage stats', slug: 'usage/usage-stats' },
      { label: 'Advanced analytics', slug: 'usage/advanced-analytics' },
    ],
  },
  {
    label: 'Protect your rules',
    items: [
      { label: 'Tamper protection', slug: 'reducers/tamper-protection' },
      { label: 'Wait before looser rules', slug: 'reducers/settings-change-delay' },
      { label: 'Commitment Lock', slug: 'reducers/commitment-lock' },
      { label: 'Keep Curbox running', slug: 'reducers/keep-curbox-running' },
    ],
  },
  {
    label: 'Settings and help',
    items: [
      { label: 'Settings', slug: 'settings/settings' },
      { label: 'Back up and move phones', slug: 'settings/backup' },
      { label: 'Set up Shizuku', slug: 'settings/shizuku' },
      { label: 'Curbox API', slug: 'reducers/curbox-api' },
      { label: 'Problems and fixes', slug: 'help/troubleshooting' },
    ],
  },
];

// https://astro.build/config
export default defineConfig({
  // Served as a subsite under the main custom domain (curbox.app/docs/).
  site: 'https://curbox.app',
  base: '/docs',
  integrations: [
    sitemap({
      // Help crawlers understand freshness and crawl cadence.
      changefreq: 'weekly',
      lastmod: new Date(),
    }),
    starlight({
      title: 'Curbox',
      description: SITE_DESCRIPTION,
      logo: {
        light: './src/assets/curbox-logo-light.svg',
        dark: './src/assets/curbox-logo-dark.svg',
        replacesTitle: false,
      },
      favicon: '/favicon.svg',
      social: {
        github: REPO_URL,
      },
      editLink: {
        baseUrl: `${DOCS_REPO_URL}/edit/main/`,
      },
      expressiveCode: {
        themes: ['github-dark-default', 'github-light-default'],
        styleOverrides: {
          borderRadius: '0.75rem',
          codeFontFamily: "'Space Mono', ui-monospace, 'SF Mono', Menlo, monospace",
          codeFontSize: '0.86rem',
          frames: { shadowColor: 'transparent' },
        },
      },
      // Injected into <head> of every docs page for SEO + AI/LLM crawling.
      head: [
        {
          tag: 'meta',
          attrs: {
            name: 'robots',
            content:
              'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
          },
        },
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          content: JSON.stringify(structuredData),
        },
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap',
          },
        },
        {
          tag: 'script',
          attrs: {
            async: true,
            src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6691567820758785',
            crossorigin: 'anonymous',
          },
        },
        {
          tag: 'script',
          content: `!function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||((p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r));var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="Sn Cn init Hn Un Gn Yi zn Kn qn capture Vn kn calculateEventProperties es register register_once register_for_session unregister unregister_for_session os Bn ss getFeatureFlag getFeatureFlagPayload getFeatureFlagResult getAllFeatureFlags isFeatureEnabled reloadFeatureFlags updateFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys renderSurvey displaySurvey cancelPendingSurvey canRenderSurvey canRenderSurveyAsync ls identify setPersonProperties unsetPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset us shutdown setIdentity clearIdentity get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException addExceptionStep captureLog startExceptionAutocapture stopExceptionAutocapture loadToolbar get_property getSessionProperty rs Xn createPersonProfile setInternalOrTestUser ns $n vs opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing get_explicit_consent_status is_capturing clear_opt_in_out_capturing Jn debug tr At getPageViewId captureTraceFeedback captureTraceMetric Ln".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
posthog.init('phc_CoWQ2X7F68VxjSBEPr888kvU23pydNvcaMt7aLFz5uub', {
  api_host: 'https://us.i.posthog.com',
  defaults: '2026-05-30',
  person_profiles: 'identified_only', // or 'always' to create profiles for anonymous users as well
});`,
        },
      ],
      customCss: ['./src/styles/custom.css'],
      components: {
        PageTitle: './src/components/overrides/PageTitle.astro',
        Search: './src/components/overrides/Search.astro',
        SiteTitle: './src/components/overrides/SiteTitle.astro',
      },
      sidebar,
    }),
    tailwind({
      // Disable the default base styles so Starlight's styles take precedence
      applyBaseStyles: false,
    }),
    mdx(),
    react(),
  ],
});
