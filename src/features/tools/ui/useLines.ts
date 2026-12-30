import { useState } from "react";

/** Rows of an invoice or quotation: add, change and remove. The last row always stays. */
export function useLines<Line extends object>(first: Line, blank: Line) {
  const [lines, setLines] = useState([{ ...first, id: 0 }]);

  return {
    lines,
    addLine: () => setLines((current) => [...current, { ...blank, id: Math.max(...current.map((line) => line.id)) + 1 }]),
    changeLine: (id: number, change: Partial<Line>) => setLines((current) => current.map((line) => (line.id === id ? { ...line, ...change } : line))),
    removeLine: (id: number) => setLines((current) => (current.length > 1 ? current.filter((line) => line.id !== id) : current)),
  };
}
