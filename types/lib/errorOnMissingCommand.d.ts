export function errorOnMissingCommand({
  name,
  commands,
}: {
  name: string
  commands: Record<string, string>
}): never
