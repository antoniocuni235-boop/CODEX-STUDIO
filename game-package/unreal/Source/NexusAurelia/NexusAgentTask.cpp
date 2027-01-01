#include "NexusAgentTask.h"
void ANexusAgentTask::CompleteTask(){ bCompleted=true; UE_LOG(LogTemp,Log,TEXT("Nexus task completed by %s: %s"),*AgentId,*TaskText); }
