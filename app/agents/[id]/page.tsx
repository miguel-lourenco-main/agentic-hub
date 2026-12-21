// Static export compatible page

import { notFound } from "next/navigation";
import { AgentContent } from "@/components/agents/agent-content";
import { agents } from "@/data/agents";
import { getAgentMetrics } from "@/data/mock-series";

// Pre-render one page per known agent id; unknown ids fall through to notFound().
export async function generateStaticParams() {
  return agents.map((agent) => ({
    id: agent.id,
  }));
}

export default async function AgentPage({ params }: { params: { id: string } }) {
  const agent = agents.find(a => a.id === params.id);

  // notFound() throws, so `agent` is defined past this point.
  if (!agent) {
    notFound();
  }

  return <AgentContent agent={agent} metricsData={getAgentMetrics(agent)} />;
}
