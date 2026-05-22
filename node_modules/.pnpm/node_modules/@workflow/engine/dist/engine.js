export class WorkflowEngine {
    workflows;
    runner;
    constructor(workflows, runner) {
        this.workflows = workflows;
        this.runner = runner;
    }
    getWorkflow(name) {
        return this.workflows.find((w) => w.name === name);
    }
    async run(workflowName, message, ctx) {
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
``;
