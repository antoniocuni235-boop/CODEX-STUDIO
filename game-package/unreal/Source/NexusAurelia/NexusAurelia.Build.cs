using UnrealBuildTool;
public class NexusAurelia : ModuleRules { public NexusAurelia(ReadOnlyTargetRules Target) : base(Target) { PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs; PublicDependencyModuleNames.AddRange(new[] {"Core","CoreUObject","Engine","InputCore","EnhancedInput"}); } }
