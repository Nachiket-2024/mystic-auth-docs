import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'mystic_auth/README',
      label: 'Overview',
    },
    {
      type: 'category',
      label: 'Using as a Template',
      link: {
        type: 'doc',
        id: 'mystic_auth/template-usage/overview',
      },
      items: [
        'mystic_auth/template-usage/quickstart',
        'mystic_auth/template-usage/ownership-split',
        'mystic_auth/template-usage/customization',
        'mystic_auth/template-usage/frontend-customization',
        'mystic_auth/template-usage/downstream-launch-checklist',
        'mystic_auth/template-usage/cheatsheet',
        {
          type: 'category',
          label: 'Syncing Upstream',
          link: {
            type: 'doc',
            id: 'mystic_auth/template-usage/syncing-upstream/README',
          },
          items: [
            'mystic_auth/template-usage/syncing-upstream/rebuild-and-push',
            'mystic_auth/template-usage/syncing-upstream/troubleshooting',
            'mystic_auth/template-usage/syncing-upstream/agent-prompt',
          ],
        },
        'mystic_auth/template-usage/worked-example',
      ],
    },
    {
      type: 'html',
      value: '<hr class="sidebar-divider" />',
      className: 'sidebar-divider-container',
    },
    {
      type: 'doc',
      id: 'mystic_auth/api/reference',
      label: 'API Reference',
    },
    {
      type: 'doc',
      id: 'mystic_auth/appearance/overview',
      label: 'Appearance',
    },
    {
      type: 'category',
      label: 'Architecture',
      link: {
        type: 'doc',
        id: 'mystic_auth/architecture/system-overview',
      },
      items: [
        'mystic_auth/architecture/backend',
        'mystic_auth/architecture/frontend',
        'mystic_auth/architecture/code-map',
      ],
    },
    {
      type: 'category',
      label: 'Authentication',
      link: {
        type: 'doc',
        id: 'mystic_auth/authentication/overview',
      },
      items: [
        'mystic_auth/authentication/signup-and-verification',
        'mystic_auth/authentication/login',
        'mystic_auth/authentication/logout',
        'mystic_auth/authentication/password-reset',
        {
          type: 'category',
          label: 'Session Management',
          link: {
            type: 'doc',
            id: 'mystic_auth/authentication/session-management/README',
          },
          items: [
            'mystic_auth/authentication/session-management/token-lifecycle',
            'mystic_auth/authentication/session-management/list-and-revoke-sessions',
            'mystic_auth/authentication/session-management/real-time-push',
            'mystic_auth/authentication/session-management/frontend-and-checks',
          ],
        },
        'mystic_auth/authentication/oauth2-pkce',
        'mystic_auth/authentication/passkeys',
        {
          type: 'category',
          label: 'Account Deletion and Purge',
          link: {
            type: 'doc',
            id: 'mystic_auth/authentication/account-deletion/README',
          },
          items: [
            'mystic_auth/authentication/account-deletion/self-service',
            'mystic_auth/authentication/account-deletion/permission-protected-actions-and-purge',
            'mystic_auth/authentication/account-deletion/frontend',
          ],
        },
        {
          type: 'category',
          label: 'System Superuser',
          link: {
            type: 'doc',
            id: 'mystic_auth/authentication/system-superuser/README',
          },
          items: [
            'mystic_auth/authentication/system-superuser/app-policies',
            'mystic_auth/authentication/system-superuser/creation-and-promotion-behavior',
            'mystic_auth/authentication/system-superuser/running-commands',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Authorization (PBAC)',
      link: {
        type: 'doc',
        id: 'mystic_auth/authorization/architecture/README',
      },
      items: [
        {
          type: 'category',
          label: 'Architecture',
          link: {
            type: 'doc',
            id: 'mystic_auth/authorization/architecture/README',
          },
          items: [
            'mystic_auth/authorization/architecture/component-responsibilities',
            'mystic_auth/authorization/architecture/full-route-list',
            'mystic_auth/authorization/architecture/frontend-ui',
            'mystic_auth/authorization/architecture/real-time-push',
          ],
        },
        'mystic_auth/authorization/policy-examples',
        'mystic_auth/authorization/unconditioned-policy-quickstart',
        'mystic_auth/authorization/common-patterns',
        'mystic_auth/authorization/condition-schema-reference',
        'mystic_auth/authorization/adding-permissions',
        'mystic_auth/authorization/adding-condition-handlers',
        'mystic_auth/authorization/writing-testing-policies',
        {
          type: 'category',
          label: 'Troubleshooting',
          link: {
            type: 'doc',
            id: 'mystic_auth/authorization/troubleshooting/README',
          },
          items: [
            'mystic_auth/authorization/troubleshooting/common-issues',
            'mystic_auth/authorization/troubleshooting/valkey-and-logging',
            'mystic_auth/authorization/troubleshooting/database-connection',
          ],
        },
      ],
    },
    {
      type: 'doc',
      id: 'mystic_auth/background-workers/procrastinate',
      label: 'Background Workers',
    },
    {
      type: 'doc',
      id: 'mystic_auth/concerns/README',
      label: 'Concerns',
    },
    {
      type: 'category',
      label: 'Database',
      link: {
        type: 'doc',
        id: 'mystic_auth/database/design',
      },
      items: ['mystic_auth/database/migration-baseline'],
    },
    {
      type: 'category',
      label: 'Deployment & DevOps',
      link: {
        type: 'doc',
        id: 'mystic_auth/deployment/README',
      },
      items: [
        'mystic_auth/deployment/environment',
        'mystic_auth/deployment/routing',
        'mystic_auth/deployment/dependency-locking',
        'mystic_auth/deployment/scaling',
        'mystic_auth/deployment/secret-rotation',
        'mystic_auth/deployment/database-migrations',
        'mystic_auth/deployment/database-backups',
        'mystic_auth/deployment/database-restore-and-recovery',
        'mystic_auth/deployment/production-host',
        'mystic_auth/deployment/dev',
        {
          type: 'category',
          label: 'Local-Prod Deployment',
          link: {
            type: 'doc',
            id: 'mystic_auth/deployment/local-prod/README',
          },
          items: [
            'mystic_auth/deployment/local-prod/cloudflare-quick-tunnel',
            'mystic_auth/deployment/local-prod/cloudflare-named-tunnel',
            'mystic_auth/deployment/local-prod/ngrok-tunnel',
            'mystic_auth/deployment/local-prod/tailscale-funnel',
          ],
        },
        'mystic_auth/deployment/prod',
        {
          type: 'category',
          label: 'Docker',
          link: {
            type: 'doc',
            id: 'mystic_auth/docker/overview',
          },
          items: [
            'mystic_auth/docker/dockerfiles',
            'mystic_auth/docker/compose-modes',
            'mystic_auth/docker/healthchecks',
            'mystic_auth/docker/dev-workflow',
            'mystic_auth/docker/validation-history',
          ],
        },
        'mystic_auth/cicd/overview',
        'mystic_auth/cicd/local-validation',
      ],
    },
    {
      type: 'doc',
      id: 'mystic_auth/documentation-style',
      label: 'Documentation Style',
    },
    {
      type: 'category',
      label: 'Environment',
      link: {
        type: 'doc',
        id: 'mystic_auth/environment/README',
      },
      items: [
        'mystic_auth/environment/backend',
        'mystic_auth/environment/frontend',
        'mystic_auth/environment/compose',
        'mystic_auth/environment/tooling',
      ],
    },
    {
      type: 'doc',
      id: 'mystic_auth/error-monitoring/overview',
      label: 'Error Monitoring',
    },
    {
      type: 'doc',
      id: 'mystic_auth/error-monitoring/ntfy-alerts',
      label: 'ntfy Alerts',
    },
    {
      type: 'doc',
      id: 'mystic_auth/geolocation/overview',
      label: 'Geolocation',
    },
    {
      type: 'category',
      label: 'Glossary',
      link: {
        type: 'doc',
        id: 'mystic_auth/glossary/README',
      },
      items: [
        'mystic_auth/glossary/authentication',
        'mystic_auth/glossary/authorization',
        'mystic_auth/glossary/infrastructure',
        'mystic_auth/glossary/frontend',
        'mystic_auth/glossary/operations',
        'mystic_auth/glossary/testing',
        'mystic_auth/glossary/tooling',
      ],
    },
    {
      type: 'doc',
      id: 'mystic_auth/legal/overview',
      label: 'Legal',
    },
    {
      type: 'category',
      label: 'Project Story',
      link: {
        type: 'doc',
        id: 'mystic_auth/project-story/README',
      },
      items: [
        {
          type: 'category',
          label: 'How It Evolved',
          link: {
            type: 'doc',
            id: 'mystic_auth/project-story/timeline/README',
          },
          items: [
            'mystic_auth/project-story/timeline/aug',
            'mystic_auth/project-story/timeline/sep-oct',
            'mystic_auth/project-story/timeline/feb-jul',
            'mystic_auth/project-story/timeline/aug-2026',
            'mystic_auth/project-story/timeline/sep',
            'mystic_auth/project-story/timeline/oct',
            'mystic_auth/project-story/timeline/nov',
            'mystic_auth/project-story/timeline/dec',
          ],
        },
        {
          type: 'category',
          label: 'Structure: Then and Now',
          link: {
            type: 'doc',
            id: 'mystic_auth/project-story/structure-then-and-now/folder-tree-then',
          },
          items: [
            'mystic_auth/project-story/structure-then-and-now/folder-tree-then',
            'mystic_auth/project-story/structure-then-and-now/folder-tree-now',
            'mystic_auth/project-story/structure-then-and-now/what-changed',
          ],
        },
        'mystic_auth/project-story/tools',
      ],
    },
    {
      type: 'category',
      label: 'Security',
      link: {
        type: 'doc',
        id: 'mystic_auth/security/decisions',
      },
      items: [
        'mystic_auth/security/decisions-auth',
        'mystic_auth/security/decisions-infra',
        'mystic_auth/security/decisions-product',
        'mystic_auth/security/asvs-mapping',
        'mystic_auth/security/threat-model',
        'mystic_auth/security/hardening',
        'mystic_auth/security/hardening-http',
        'mystic_auth/security/hardening-infra',
        'mystic_auth/security/hardening-abuse-prevention',
        'mystic_auth/security/integration-secrets',
      ],
    },
    {
      type: 'category',
      label: 'Testing & CI/CD',
      link: {
        type: 'doc',
        id: 'mystic_auth/testing/overview',
      },
      items: [
        'mystic_auth/testing/backend',
        'mystic_auth/testing/backend-authentication',
        'mystic_auth/testing/backend-authorization',
        'mystic_auth/testing/backend-integration',
        'mystic_auth/testing/backend-security-performance',
        'mystic_auth/testing/backend-unit',
        'mystic_auth/testing/backend-users-sessions',
        'mystic_auth/testing/frontend',
        'mystic_auth/testing/frontend-authentication',
        'mystic_auth/testing/frontend-authorization',
        'mystic_auth/testing/frontend-e2e',
        'mystic_auth/testing/frontend-integration',
        'mystic_auth/testing/frontend-pages-test-detail',
        'mystic_auth/testing/frontend-performance-measurements',
        'mystic_auth/testing/frontend-unit',
        'mystic_auth/testing/verification-history',
        'mystic_auth/testing/accessibility-manual-checklist',
        'mystic_auth/testing/tooling',
      ],
    },
    {
      type: 'category',
      label: 'Translations',
      link: {
        type: 'doc',
        id: 'mystic_auth/translations/overview/README',
      },
      items: [
        'mystic_auth/translations/overview/setup-and-formatting',
        'mystic_auth/translations/overview/ui-and-errors',
        'mystic_auth/translations/adding-a-language',
      ],
    },
  ],
};

export default sidebars;
