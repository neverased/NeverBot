export function isCommandFile(file: string): boolean {
  return (
    file.endsWith('.js') || (file.endsWith('.ts') && !file.endsWith('.d.ts'))
  );
}
