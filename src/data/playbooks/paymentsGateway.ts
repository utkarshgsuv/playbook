import type { Playbook } from '../../types/playbook';
import { auto, manual } from '../../lib/fieldSource';

export const paymentsGateway: Playbook = {
  id: 'payments-gateway',
  version: 3,
  lastSyncedAt: '2026-08-05T09:12:00Z',
  oneLiner: 'Core outbound payment processing and settlement routing for retail and corporate banking.',

  header: {
    appId: auto('APP-10234'),
    appName: auto('Payments Gateway'),
    criticalityTier: auto('P1'),
    slaTarget: auto('99.99%'),
    rto: manual('15 min'),
    rpo: manual('0 min (synchronous replication)'),
  },

  ownership: {
    description: auto(
      'Central payment processing service handling NEFT, RTGS, IMPS, and SWIFT outbound transactions. Routes to core banking ledger and settlement partners. Any downtime directly blocks customer-facing money movement.'
    ),
    businessOwner: auto('Rohan Mehta, SVP Payments Product'),
    itOwner: auto('Ananya Sharma, Director Platform Engineering'),
    onCallTeam: manual('Payments Platform SRE (PagerDuty: payments-sre-primary)'),
    onCallContact: manual('+1-415-555-0142 / Slack #payments-incident'),
    supportGroup: auto('ITM-L2-Payments'),
    hostingPlatform: auto('AWS EKS (us-east-1, us-west-2 active-active)'),
  },

  classificationMatrix: [
    auto({
      tier: 'P1',
      criteria: 'Total outage or >5% transaction failure rate for >2 min. Settlement file generation blocked.',
      ackSlaMinutes: 5,
      commCadence: 'Every 15 min on bridge',
      escalationPath: 'Auto-page Incident Manager + Payments SRE lead within 5 min',
    }),
    auto({
      tier: 'P2',
      criteria: 'Degraded latency (p99 > 3s) or isolated corridor failures (single rail affected).',
      ackSlaMinutes: 15,
      commCadence: 'Every 30 min',
      escalationPath: 'Page Payments SRE on-call, notify IT owner',
    }),
    auto({
      tier: 'P3',
      criteria: 'Non-blocking anomaly — reconciliation mismatch, delayed reporting, cosmetic dashboard issue.',
      ackSlaMinutes: 60,
      commCadence: 'Daily standup update',
      escalationPath: 'Ticket queued to Payments Platform backlog',
    }),
  ],

  triageSteps: manual([
    {
      order: 1,
      title: 'Confirm blast radius',
      description:
        'Check Grafana "Payments Overview" dashboard for error rate by rail (NEFT/RTGS/IMPS/SWIFT) and region. Confirm whether this is a single-rail or full-gateway outage before paging further.',
    },
    {
      order: 2,
      title: 'Check upstream dependency health',
      description:
        'Verify Core Ledger Service and Settlement Partner Gateway status pages. A downstream ledger outage is the most common root cause — do not restart Payments Gateway pods if ledger is the actual source.',
    },
    {
      order: 3,
      title: 'Declare and open bridge',
      description:
        'If blast radius is multi-region or >5% failure rate, declare P1 immediately, open the incident bridge, and post initial status to #payments-incident. Do not wait for root cause before declaring.',
    },
  ]),

  emergencyProtocols: manual([
    {
      id: 'ep-1',
      title: 'Emergency Regional Failover Protocol',
      description:
        'Use only if us-east-1 is confirmed unreachable or degraded beyond recovery within 10 minutes. This shifts all traffic to the us-west-2 standby cluster. Requires Incident Manager sign-off.',
      command: 'python3 /ops/scripts/failover_region.py --target us-west-2 --force',
      warning:
        'Irreversible without a second manual failback. In-flight transactions in us-east-1 at time of failover may require manual reconciliation — notify Settlements team immediately after executing.',
    },
  ]),

  diagnosticLinks: [
    auto({ id: 'dl-1', label: 'Payments Overview Dashboard', url: 'https://grafana.internal/d/payments-overview', system: 'Grafana' }),
    auto({ id: 'dl-2', label: 'Gateway Error Logs', url: 'https://splunk.internal/app/search?q=index%3Dpayments-gateway', system: 'Splunk' }),
    auto({ id: 'dl-3', label: 'EKS Cluster Health', url: 'https://cloudwatch.aws.amazon.com/dashboards/payments-eks', system: 'CloudWatch' }),
    manual({ id: 'dl-4', label: 'Settlement Partner Status Page', url: 'https://status.settlementpartner.example.com', system: 'ServiceNow' }),
  ],

  sopRows: [
    manual({
      id: 'sop-1',
      failureScenario: 'Elevated 5xx errors from Payments Gateway pods',
      rootCause: 'Pod memory pressure from unbounded transaction queue during peak load',
      mitigationAction: 'Scale deployment via `kubectl scale deploy/payments-gateway --replicas=24 -n payments`, then investigate queue backlog',
    }),
    manual({
      id: 'sop-2',
      failureScenario: 'RTGS rail transactions timing out',
      rootCause: 'RBI RTGS gateway maintenance window or network partition to partner endpoint',
      mitigationAction: 'Check partner status page; if confirmed partner-side, enable RTGS circuit breaker to queue transactions for retry: `python3 /ops/scripts/toggle_circuit_breaker.py --rail RTGS --state open`',
    }),
    manual({
      id: 'sop-3',
      failureScenario: 'Settlement file generation fails at EOD batch',
      rootCause: 'Core Ledger Service returning incomplete transaction set',
      mitigationAction: 'Do not re-trigger batch job. Escalate to Core Ledger on-call, verify ledger replication lag before retry',
    }),
    manual({
      id: 'sop-4',
      failureScenario: 'Duplicate transaction submissions detected',
      rootCause: 'Idempotency cache (Redis) eviction under memory pressure',
      mitigationAction: 'Check Redis cluster memory via CloudWatch; failover to replica if primary is degraded. Flag affected transaction IDs to Reconciliation team',
    }),
    manual({
      id: 'sop-5',
      failureScenario: 'IMPS transactions stuck in "processing" state',
      rootCause: 'NPCI IMPS switch acknowledgment timeout',
      mitigationAction: 'Query stuck transaction count via Splunk saved search "imps-stuck-txns". If >500, initiate manual status reconciliation batch job',
    }),
  ],

  dependencies: [
    auto({ id: 'dep-1', name: 'Core Ledger Service', type: 'upstream', description: 'Authoritative account balance and posting engine' }),
    auto({ id: 'dep-2', name: 'Fraud Screening Service', type: 'upstream', description: 'Real-time transaction risk scoring, blocking call' }),
    auto({ id: 'dep-3', name: 'Customer Notification Service', type: 'downstream', description: 'SMS/push notification on transaction completion' }),
    auto({ id: 'dep-4', name: 'Payments Primary DB (Aurora PostgreSQL)', type: 'database', description: 'Multi-AZ, us-east-1 primary / us-west-2 read replica' }),
    auto({ id: 'dep-5', name: 'NPCI IMPS Switch', type: 'external-gateway', description: 'National Payments Corporation of India IMPS rail' }),
    auto({ id: 'dep-6', name: 'RBI RTGS Gateway', type: 'external-gateway', description: 'Reserve Bank of India RTGS settlement rail' }),
    auto({ id: 'dep-7', name: 'SWIFT Network Gateway', type: 'external-gateway', description: 'Cross-border wire transfer messaging' }),
  ],
};
