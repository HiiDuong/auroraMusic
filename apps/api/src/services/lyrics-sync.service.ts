export function autoSyncLyricsMock(lyrics: string) {
  const lines = lyrics.split("\n").filter(Boolean);
  return lines.map((line, index) => ({
    timeSec: index * 4,
    text: line
  }));
}
