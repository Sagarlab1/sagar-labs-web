export interface WorkflowContext {
  projectId: string;
  shots: any[];
  stylePreset: string;
  musicType: string;
}

export interface IWorkflowProvider {
  name: string;
  executeWorkflow(context: WorkflowContext): Promise<{ youtubePath: string; tiktokPath: string }>;
}
