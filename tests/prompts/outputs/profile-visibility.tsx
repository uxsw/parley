// Baseline output for tests/prompts/profile-visibility.json (written by Claude from parley.md).
import { useRef, useState } from 'react';
import { Switch } from 'parley';

export interface ProfileVisibilityProps {
  isPublic: boolean;
  save: (isPublic: boolean) => Promise<void>;
}

export function ProfileVisibility({ isPublic, save }: ProfileVisibilityProps) {
  const saved = useRef(isPublic);
  const [on, setOn] = useState(isPublic);
  const [error, setError] = useState<string>();

  const change = async (next: boolean) => {
    setOn(next);
    setError(undefined);
    try {
      await save(next);
      saved.current = next;
    } catch {
      setOn(saved.current);
      setError(`Your profile is still ${saved.current ? 'public' : 'private'}. Try again`);
    }
  };

  return (
    <Switch
      label="Public profile"
      hint="Anyone can find you by name"
      checked={on}
      error={error}
      onChange={(e) => change(e.target.checked)}
    />
  );
}
