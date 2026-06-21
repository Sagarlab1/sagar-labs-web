import { IWorkflowProvider, WorkflowContext } from './workflow_provider.js';
import { NativeProvider } from './native_provider.js';

export class ComfyUIProvider implements IWorkflowProvider {
  name = 'ComfyUI Workflow Engine';

  async executeWorkflow(context: WorkflowContext): Promise<{ youtubePath: string; tiktokPath: string }> {
    console.log(`[ComfyUIProvider] Initiating ComfyUI API graph execution for project: ${context.projectId}`);
    // ComfyUI workflow would send a JSON prompt graph to the ComfyUI HTTP client.
    // We fall back to the Native execution compiler for compiling the final video sequence locally.
    const native = new NativeProvider();
    return native.executeWorkflow(context);
  }
}
