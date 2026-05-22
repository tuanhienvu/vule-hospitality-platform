import defs from '../definitions/workflows.json' assert { type: 'json' };
import type { WorkflowDefinition } from '@workflow/engine';

export function loadWorkflows(): WorkflowDefinition[] {
  return defs as unknown as WorkflowDefinition[];
}
