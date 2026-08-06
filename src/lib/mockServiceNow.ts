import type { PlaybookDraft } from '../types/create';
import { auto, manual } from './fieldSource';
import { generateAppId, slugify } from './id';

const SAMPLE_BUSINESS_OWNERS = ['Priya Nair, VP Platform', 'Karan Malhotra, VP Operations', 'Divya Reddy, VP Engineering'];
const SAMPLE_IT_OWNERS = ['Sanjay Gupta, Engineering Manager', 'Fatima Khan, Engineering Lead'];
const SAMPLE_HOSTING = ['AWS EKS (ap-south-1)', 'AWS EKS (us-east-1)', 'AWS ECS Fargate (ap-south-1)'];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function fetchFromServiceNow(appName: string): PlaybookDraft {
  return {
    id: slugify(appName),
    oneLiner: '',
    header: {
      appId: auto(generateAppId()),
      appName: auto(appName),
      criticalityTier: auto('P2'),
      slaTarget: auto('99.9%'),
      rto: manual(''),
      rpo: manual(''),
    },
    ownership: {
      description: manual(''),
      businessOwner: auto(pick(SAMPLE_BUSINESS_OWNERS)),
      itOwner: auto(pick(SAMPLE_IT_OWNERS)),
      onCallTeam: manual(''),
      onCallContact: manual(''),
      supportGroup: auto(`ITM-L2-${slugify(appName).slice(0, 12)}`),
      hostingPlatform: auto(pick(SAMPLE_HOSTING)),
    },
    classificationMatrix: [],
    triageSteps: manual([
      { order: 1, title: '', description: '' },
      { order: 2, title: '', description: '' },
      { order: 3, title: '', description: '' },
    ]),
    emergencyProtocols: null,
    diagnosticLinks: [],
    sopRows: [],
    dependencies: [],
  };
}
