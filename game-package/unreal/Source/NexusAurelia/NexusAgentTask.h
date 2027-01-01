#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NexusAgentTask.generated.h"
UCLASS(Blueprintable) class NEXUSAURELIA_API ANexusAgentTask : public AActor { GENERATED_BODY() public: UPROPERTY(EditAnywhere,BlueprintReadWrite) FString AgentId; UPROPERTY(EditAnywhere,BlueprintReadWrite) FString TaskText; UPROPERTY(EditAnywhere,BlueprintReadWrite) bool bCompleted=false; UFUNCTION(BlueprintCallable) void CompleteTask(); };
