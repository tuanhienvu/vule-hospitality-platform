import type { Context, SkillRunner, WorkflowDefinition } from "./types";

export class WorkflowEngine {
  constructor(
    private workflows: WorkflowDefinition[],
    private runner: SkillRunner
  ) {}

  getWorkflow(name: string) {
    return this.workflows.find((w) => w.name === name);
  }

  async run(
  workflowName: string,
  message: string,
  ctx: any
): Promise<any> {
  const workflow = this.getWorkflow(workflowName);

  if (!workflow) {
    return {
      type: "error",
      message: "Workflow not found",
    };
  }

  let finalOutput: any = {};

  for (const step of workflow.steps) {
    const result = await this.runner(step.skill, { message }, ctx);

    if (result.needUserInput) {
      return {
        type: "ask",
        message: result.needUserInput.question,
      };
    }

    // ✅ QUAN TRỌNG: merge output
    if (result.output) {
      finalOutput = {
        ...finalOutput,
        ...result.output,
      };
    }
  }

  return {
    type: "inform",
    message: "OK",
    output: finalOutput, // ✅ return ra ngoài
  };
}
}
``