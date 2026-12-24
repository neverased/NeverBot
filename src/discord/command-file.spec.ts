import { isCommandFile } from './command-file';

describe('isCommandFile', () => {
  it.each([
    ['ping.ts', true],
    ['ping.js', true],
    ['ping.d.ts', false],
    ['ping.js.map', false],
  ])('checks %s', (file: string, expected: boolean): void => {
    expect(isCommandFile(file)).toBe(expected);
  });
});
