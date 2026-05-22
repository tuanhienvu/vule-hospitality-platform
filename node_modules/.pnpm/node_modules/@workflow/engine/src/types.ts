export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json }
  | Json[];

export type Context = {
  userId: string;
  slots?: Record<string, any>;
  results?: Record<string, any>;
  flags?: Record<string, boolean>;
  activeWorkflow?: string;
};

export type StepResult = {
  ok: boolean;
  output?: any;
  needUserInput?: {
    question: string;
    missing: string[];
  };
};

export type SkillRunner = (
  skillId: string,
  input: any,
  ctx: Context
) => Promise<StepResult>;

export type WorkflowDefinition = {
  name: string;
  steps: {
    id: string;
    skill: string;
  }[];
};
