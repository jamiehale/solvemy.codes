import type { PuzzleKey } from '../puzzle-key';
import { Word } from './Word';

interface BoardProps {
  puzzle: string;
  puzzleKey: PuzzleKey;
  selectedLetter: string | null;
  duplicateGuesses: Set<string>;
}

export const Board = ({
  puzzle,
  puzzleKey,
  selectedLetter,
  duplicateGuesses,
}: BoardProps) => {
  const puzzleWords = puzzle.split(' ');

  const words = puzzleWords.map((word, i) => (
    <Word key={i} word={word} puzzleKey={puzzleKey} selectedLetter={selectedLetter} duplicateGuesses={duplicateGuesses} />
  ));

  return (
    <div data-testid='board' className='flex flex-wrap gap-5'>{words}</div>
  );
};

