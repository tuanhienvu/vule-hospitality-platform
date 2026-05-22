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
    ctx: Context
  ): Promise<any> {
    const workflow = this.getWorkflow(workflowName);

    if (!workflow) {
      return {
        type: "error",
        message: "Workflow not found",
      };
    }

    for (const step of workflow.steps) {
      const result = await this.runner(step.skill, { message }, ctx);

      if (result.needUserInput) {
        return {
          type: "ask",
          message: result.needUserInput.question,
        };
      }
    }

    return {
      type: "inform",
      message: "Workflow completed",
    };
  }
}
``