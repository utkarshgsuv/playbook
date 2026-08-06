import type { Playbook } from '../../types/playbook';
import { auto, manual } from '../../lib/fieldSource';

export const customerPortal: Playbook = {
  id: 'customer-portal',
  version: 2,
  lastSyncedAt: '2026-08-02T11:20:00Z',
  oneLiner: 'Customer-facing web and mobile banking portal for account management and statements.',

  header: {
    appId: auto('APP-11045'),
    appName: auto('Customer Portal'),
    criticalityTier: auto('P2'),
    slaTarget: auto('99.9%'),
    rto: manual('30 min'),
    rpo: manual('5 min'),
  },

  ownership: {
    description: auto(
      'Customer-facing web and mobile portal providing account balance views, statements, fund transfer initiation, and support ticket submission. Payment execution is delegated to Payments Gateway — Customer Portal itself does not hold settlement risk.'
    ),
    businessOwner: auto('Neha Kapoor, VP Digital Channels'),
    itOwner: auto('Vikram Singh, Engineering Manager, Web Platform'),
    onCallTeam: manual('Web Platform On-Call (PagerDuty: web-platform-primary)'),
    onCallContact: manual('+1-212-555-0198 / Slack #web-platform-incident'),
    supportGroup: auto('ITM-L2-DigitalChannels'),
    hostingPlatform: auto('AWS EKS + CloudFront (us-east-1)'),
  },

  classificationMatrix: [
    auto({
      tier: 'P1',
      criteria: 'Full portal outage (login unavailable) affecting all users.',
      ackSlaMinutes: 10,
      commCadence: 'Every 20 min on bridge',
      escalationPath: 'Page Incident Manager + Web Platform lead',
    }),
    auto({
      tier: 'P2',
      criteria: 'Partial degradation — statements or transfer initiation failing, login unaffected.',
      ackSlaMinutes: 20,
      commCadence: 'Every 30 min',
      escalationPath: 'Page Web Platform on-call',
    }),
    auto({
      tier: 'P3',
      criteria: 'Cosmetic UI bug, isolated browser/device issue, or non-blocking slow page load.',
      ackSlaMinutes: 120,
      commCadence: 'Next business day',
      escalationPath: 'Ticket to Web Platform backlog',
    }),
  ],

  triageSteps: manual([
    {
      order: 1,
      title: 'Check CDN and edge status first',
      description:
        'A large share of "portal down" reports are CloudFront edge or DNS issues, not application faults. Check the CloudFront distribution health dashboard before touching the application tier.',
    },
    {
      order: 2,
      title: 'Distinguish login failure from feature failure',
      description:
        'Ask: can users log in at all? If yes, this is a partial (P2) incident scoped to a specific feature (statements, transfers) — do not escalate to P1 without confirming full login failure.',
    },
    {
      order: 3,
      title: 'Check downstream Payments Gateway status',
      description:
        'Fund transfer initiation calls Payments Gateway. If that service is degraded, Customer Portal will show transfer failures that are not fixable from this side — cross-reference the Payments Gateway playbook.',
    },
  ]),

  emergencyProtocols: null,

  diagnosticLinks: [
    auto({ id: 'dl-1', label: 'Portal Uptime Dashboard', url: 'https://grafana.internal/d/customer-portal', system: 'Grafana' }),
    auto({ id: 'dl-2', label: 'Frontend Error Logs', url: 'https://splunk.internal/app/search?q=index%3Dcustomer-portal', system: 'Splunk' }),
    auto({ id: 'dl-3', label: 'CloudFront Distribution Health', url: 'https://cloudwatch.aws.amazon.com/dashboards/portal-cdn', system: 'CloudWatch' }),
  ],

  sopRows: [
    manual({
      id: 'sop-1',
      failureScenario: 'Login page returns 502 for a subset of users',
      rootCause: 'One of three EKS availability-zone node groups failing health checks',
      mitigationAction: 'Check target group health in CloudWatch; cordon the unhealthy AZ node group: `kubectl cordon -l zone=us-east-1c`',
    }),
    manual({
      id: 'sop-2',
      failureScenario: 'Statement PDF generation timing out',
      rootCause: 'Statement rendering service backlog during month-end peak',
      mitigationAction: 'Check queue depth on statement-render SQS queue; scale worker deployment: `kubectl scale deploy/statement-renderer --replicas=12`',
    }),
    manual({
      id: 'sop-3',
      failureScenario: 'Session drops mid-use for logged-in users',
      rootCause: 'Session store (ElastiCache Redis) node failover event',
      mitigationAction: 'Confirm Redis failover completed via CloudWatch; sessions are ephemeral by design, advise users to re-login, no data loss expected',
    }),
    manual({
      id: 'sop-4',
      failureScenario: 'Fund transfer form submits but shows generic error',
      rootCause: 'Payments Gateway returning non-standard error code not mapped in portal UI',
      mitigationAction: 'Cross-check Payments Gateway status; this is typically a downstream issue — do not restart Customer Portal pods',
    }),
  ],

  dependencies: [
    auto({ id: 'dep-1', name: 'Payments Gateway', type: 'downstream', description: 'Delegated call for fund transfer execution' }),
    auto({ id: 'dep-2', name: 'Account & Ledger Read API', type: 'upstream', description: 'Read-only balance and transaction history feed' }),
    auto({ id: 'dep-3', name: 'Identity & Auth Service', type: 'upstream', description: 'SSO/OAuth login and session token issuance' }),
    auto({ id: 'dep-4', name: 'Portal Session Store (ElastiCache Redis)', type: 'database', description: 'us-east-1, cluster mode enabled' }),
    auto({ id: 'dep-5', name: 'CloudFront CDN', type: 'external-gateway', description: 'Edge delivery and static asset caching' }),
  ],
};
