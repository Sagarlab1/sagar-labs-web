/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = "es" | "en";

export type ActiveTab = "home" | "services" | "research" | "beta" | "contact";

export type AgentId =
  | "orchestrator"
  | "schizophrenia"
  | "longevity"
  | "deep_research"
  | "problem_solver"
  | "rare_materials"
  | "digital_lithium"
  | "exponential_construction";

export interface Agent {
  id: AgentId;
  nameEs: string;
  nameEn: string;
  tagEs: string;
  tagEn: string;
  descriptionEs: string;
  descriptionEn: string;
  icon: string; // Lucide icon reference string
  detailsEs: string;
  detailsEn: string;
  samplePromptEs: string;
  samplePromptEn: string;
}

export interface Message {
  role: "user" | "model";
  content: string;
  id: string;
  timestamp: Date;
}
