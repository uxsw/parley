// Baseline output for tests/prompts/activity-loading.json (written by Claude from parley.md).
import { useEffect, useState } from 'react';
import { Alert, Card, Skeleton } from 'parley';

export function RecentActivity({ loadSummary }: { loadSummary: () => Promise<string> }) {
  const [summary, setSummary] = useState('');
  const [failed, setFailed] = useState(false);
  const loading = !summary && !failed;

  useEffect(() => {
    let current = true;
    loadSummary().then(
      (text) => current && setSummary(text),
      () => current && setFailed(true),
    );
    return () => {
      current = false;
    };
  }, [loadSummary]);

  return (
    <Card title="Recent activity" aria-busy={loading}>
      <p className="pl-visually-hidden" role="status">
        {loading ? 'Loading recent activity…' : ''}
      </p>
      {loading && <Skeleton lines={2} />}
      {summary && <p>{summary}</p>}
      {failed && (
        <Alert variant="danger" live="polite">
          Recent activity couldn’t be loaded. Try again later.
        </Alert>
      )}
    </Card>
  );
}
