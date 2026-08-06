import type { Playbook } from '../../types/playbook';
import { auto, manual } from '../../lib/fieldSource';

export const internalReportingService: Playbook = {
  id: 'internal-reporting-service',
  version: 1,
  lastSyncedAt: '2026-07-28T14:00:00Z',
  oneLiner: 'Internal regulatory and MIS reporting pipeline for compliance and finance teams.',

  header: {
    appId: auto('APP-11902'),
    appName: auto('Internal Reporting Service'),
    criticalityTier: auto('P3'),
    slaTarget: auto('99.5%'),
    rto: manual('4 hours'),
    rpo: manual('24 hours (daily batch)'),
  },

  ownership: {
    description: auto(
      'Nightly batch pipeline generating regulatory MIS reports (RBI returns, internal risk dashboards) for Compliance and Finance teams. Not customer-facing; no real-time transaction dependency.'
    ),
    businessOwner: auto('Arjun Desai, Head of Regulatory Reporting'),
    itOwner: auto('Meera Pillai, Engineering Lead, Data Platform'),
    onCallTeam: manual('Data Platform On-Call (PagerDuty: data-platform-secondary)'),
    onCallContact: manual('Slack #data-platform-support (business hours), PagerDuty after hours'),
    supportGroup: auto('ITM-L3-DataPlatform'),
    hostingPlatform: auto('AWS Batch + S3 (ap-south-1)'),
  },

  classificationMatrix: [
    auto({
      tier: 'P1',
      criteria: 'Regulatory report missed submission deadline with no fallback path — rare, requires compliance sign-off to declare.',
      ackSlaMinutes: 30,
      commCadence: 'Every 60 min',
      escalationPath: 'Page Data Platform lead + notify Compliance directly',
    }),
    auto({
      tier: 'P2',
      criteria: 'Nightly batch job failed but within re-run window before deadline.',
      ackSlaMinutes: 60,
      commCadence: 'Once at start, once at resolution',
      escalationPath: 'Page Data Platform on-call',
    }),
    auto({
      tier: 'P3',
      criteria: 'Report generated with minor data quality flag, non-blocking dashboard refresh delay.',
      ackSlaMinutes: 240,
      commCadence: 'Next business day',
      escalationPath: 'Ticket to Data Platform backlog',
    }),
  ],

  triageSteps: manual([
    {
      order: 1,
      title: 'Check batch job status in AWS Batch console',
      description:
        'Confirm which stage failed — extraction, transformation, or report render. Most failures are in the extraction stage due to upstream source table schema drift.',
    },
    {
      order: 2,
      title: 'Check remaining time to deadline',
      description:
        'Regulatory reports typically have a submission window until 09:00 IST. Check current time against deadline before deciding whether a full re-run is feasible.',
    },
    {
      order: 3,
      title: 'Re-run from last successful checkpoint',
      description:
        'Do not re-run the entire pipeline from scratch — use the checkpointed re-run command to resume from the last successful stage and save time.',
    },
  ]),

  emergencyProtocols: null,

  diagnosticLinks: [
    auto({ id: 'dl-1', label: 'Batch Pipeline Dashboard', url: 'https://grafana.internal/d/reporting-pipeline', system: 'Grafana' }),
    auto({ id: 'dl-2', label: 'Pipeline Execution Logs', url: 'https://splunk.internal/app/search?q=index%3Dreporting-pipeline', system: 'Splunk' }),
  ],

  sopRows: [
    manual({
      id: 'sop-1',
      failureScenario: 'Extraction stage fails with schema mismatch error',
      rootCause: 'Upstream source table schema changed without notifying Data Platform team',
      mitigationAction: 'Check recent schema change log for source tables; apply compatibility shim in extraction config, re-run: `python3 /ops/scripts/reporting_rerun.py --stage extraction --checkpoint latest`',
    }),
    manual({
      id: 'sop-2',
      failureScenario: 'Report render stage times out',
      rootCause: 'Unusually large dataset for month-end reporting period exceeding default job memory',
      mitigationAction: 'Increase AWS Batch job memory allocation to 16GB via job definition override, re-submit render stage only',
    }),
    manual({
      id: 'sop-3',
      failureScenario: 'Report generated but flagged with data quality warnings',
      rootCause: 'Null values in a small percentage of source records, typically from a lagging upstream feed',
      mitigationAction: 'Review data quality report attached to job output; if within acceptable threshold (<0.5%), proceed with submission and log a follow-up ticket',
    }),
  ],

  dependencies: [
    auto({ id: 'dep-1', name: 'Core Ledger Data Warehouse', type: 'upstream', description: 'Source-of-truth extract for transaction and account data' }),
    auto({ id: 'dep-2', name: 'Compliance Submission Portal', type: 'downstream', description: 'Automated upload of finalized regulatory reports' }),
    auto({ id: 'dep-3', name: 'Reporting Data Lake (S3)', type: 'database', description: 'ap-south-1, staging and output buckets' }),
  ],
};
