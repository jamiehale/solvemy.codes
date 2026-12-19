import { Stack } from './Stack';
import { Letter } from './Letter';

interface PairProps {
  letter: string;
  solution: string;
  selected: boolean;
  duplicate: boolean;
}

export const Pair = ({
  letter,
  solution,
  selected,
  duplicate,
}: PairProps) => (
  <Stack data-pair>
    <Letter data-testid="cipher" outlined className={selected ? 'bg-blue-200' : duplicate ? 'bg-red-200' : solution !== ' ' ? 'bg-gray-200' : ''}>{letter}</Letter>
    {solution === ' ' ? <Letter data-testid="guess">&nbsp;</Letter> : <Letter data-testid="guess">{solution}</Letter>}
  </Stack>
);
