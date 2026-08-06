import type { Playbook } from '../../types/playbook';
import { paymentsGateway } from './paymentsGateway';
import { upiSwitch } from './upiSwitch';
import { customerPortal } from './customerPortal';
import { internalReportingService } from './internalReportingService';

export const mockPlaybooks: Playbook[] = [
  paymentsGateway,
  upiSwitch,
  customerPortal,
  internalReportingService,
];

export function getPlaybookById(id: string): Playbook | undefined {
  return mockPlaybooks.find((p) => p.id === id);
}
