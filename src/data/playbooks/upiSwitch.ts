import type { Playbook } from '../../types/playbook';
import { auto, manual } from '../../lib/fieldSource';

export const upiSwitch: Playbook = {
  id: 'upi-switch',
  version: 5,
  lastSyncedAt: '2026-08-04T18:45:00Z',
  oneLiner: 'High-volume UPI transaction switch handling P2P and P2M payment routing to NPCI.',

  header: {
    appId: auto('APP-10891'),
    appName: auto('UPI Switch'),
    criticalityTier: auto('P1'),
    slaTarget: auto('99.95%'),
    rto: manual('10 min'),
    rpo: manual('30 sec (async replication, bounded queue)'),
  },

  ownership: {
    description: auto(
      'Real-time UPI transaction switch processing P2P and P2M payments, routing requests to NPCI UPI network and validating VPA resolution. Handles peak loads of 1,200+ TPS during festival/salary-day windows.'
    ),
    businessOwner: auto('Kavita Iyer, VP Digital Payments'),
    itOwner: auto('Suresh Rao, Engineering Manager, UPI Platform'),
    onCallTeam: manual('UPI Switch On-Call (PagerDuty: upi-switch-primary)'),
    onCallContact: manual('+91-98765-43210 / Slack #upi-switch-incident'),
    supportGroup: auto('ITM-L2-DigitalPayments'),
    hostingPlatform: auto('AWS EKS (ap-south-1)'),
  },

  classificationMatrix: [
    auto({
      tier: 'P1',
      criteria: 'Full switch outage, or NPCI reject rate >10% sustained for 3 min.',
      ackSlaMinutes: 5,
      commCadence: 'Every 15 min on bridge',
      escalationPath: 'Auto-page Incident Manager + UPI Platform lead',
    }),
    auto({
      tier: 'P2',
      criteria: 'VPA resolution latency degraded (p95 > 2s) or single acquiring bank affected.',
      ackSlaMinutes: 15,
      commCadence: 'Every 30 min',
      escalationPath: 'Page UPI on-call engineer',
    }),
    auto({
      tier: 'P3',
      criteria: 'Non-critical alerting noise, dashboard lag, or isolated merchant integration issue.',
      ackSlaMinutes: 60,
      commCadence: 'Next business day update',
      escalationPath: 'Ticket to UPI Platform backlog',
    }),
  ],

  triageSteps: manual([
    {
      order: 1,
      title: 'Check NPCI network status first',
      description:
        'Most UPI incidents originate at the NPCI network layer, not our switch. Check the NPCI participant status dashboard before assuming an internal fault.',
    },
    {
      order: 2,
      title: 'Isolate by acquiring bank vs. issuing bank',
      description:
        'Run the Splunk saved search "upi-failure-by-bank" to see if failures cluster around specific bank codes — this distinguishes a partner-bank issue from a switch-wide fault.',
    },
    {
      order: 3,
      title: 'Verify VPA resolution service separately',
      description:
        'VPA resolution and transaction processing are decoupled services. Confirm both independently — a VPA resolution outage looks identical to a full outage from the customer app but has a different fix path.',
    },
  ]),

  emergencyProtocols: null,

  diagnosticLinks: [
    auto({ id: 'dl-1', label: 'UPI Switch Live Dashboard', url: 'https://grafana.internal/d/upi-switch-live', system: 'Grafana' }),
    auto({ id: 'dl-2', label: 'Transaction Trace Search', url: 'https://splunk.internal/app/search?q=index%3Dupi-switch', system: 'Splunk' }),
    manual({ id: 'dl-3', label: 'NPCI Participant Status Page', url: 'https://npci.status.example.com', system: 'ServiceNow' }),
    auto({ id: 'dl-4', label: 'EKS Pod & Node Health', url: 'https://cloudwatch.aws.amazon.com/dashboards/upi-eks', system: 'CloudWatch' }),
  ],

  sopRows: [
    manual({
      id: 'sop-1',
      failureScenario: 'Sudden spike in "BT" (bank timeout) response codes',
      rootCause: 'Issuing bank core system slow or unresponsive to NPCI callback',
      mitigationAction: 'No action on our side — confirm via NPCI dashboard, communicate expected customer impact to support desk',
    }),
    manual({
      id: 'sop-2',
      failureScenario: 'VPA resolution requests timing out',
      rootCause: 'VPA resolution cache (Redis) cold after deployment or node failure',
      mitigationAction: 'Check Redis cluster hit ratio in Grafana; if <70%, cache is likely cold — allow 5-10 min warm-up or manually trigger cache prewarm job',
    }),
    manual({
      id: 'sop-3',
      failureScenario: 'Duplicate debit reported by customers',
      rootCause: 'Retry logic firing before NPCI acknowledgment received, idempotency key collision',
      mitigationAction: 'Pull affected transaction IDs from Splunk "upi-duplicate-debit" search, escalate to Reconciliation team, do not manually reverse without their confirmation',
    }),
    manual({
      id: 'sop-4',
      failureScenario: 'Merchant P2M transactions failing while P2P succeeds',
      rootCause: 'Merchant category code (MCC) validation service degraded',
      mitigationAction: 'Check MCC validation service health separately; if degraded, this is isolated to P2M — communicate scope precisely to avoid over-declaring severity',
    }),
  ],

  dependencies: [
    auto({ id: 'dep-1', name: 'NPCI UPI Network', type: 'external-gateway', description: 'National switch for all UPI transaction routing' }),
    auto({ id: 'dep-2', name: 'VPA Resolution Service', type: 'upstream', description: 'Resolves virtual payment addresses to bank account mappings' }),
    auto({ id: 'dep-3', name: 'Fraud & Risk Engine', type: 'upstream', description: 'Real-time transaction scoring, blocking call, shared with Payments Gateway' }),
    auto({ id: 'dep-4', name: 'UPI Switch Primary DB (Aurora PostgreSQL)', type: 'database', description: 'ap-south-1, multi-AZ' }),
    auto({ id: 'dep-5', name: 'Merchant Notification Service', type: 'downstream', description: 'Webhook delivery to merchant integration partners' }),
  ],
};
