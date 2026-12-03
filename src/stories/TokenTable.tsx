import { surfaces, tokens } from '../foundations/tokens';

/** Lists a component's tokens: Sass name, Figma variable, what it references, and its value per surface. */
export function TokenTable({ component }: { component: string }) {
  const rows = tokens.filter((t) => t.tier === 'component' && t.path.startsWith(`${component}.`));
  return (
    <table className="sb-table">
      <thead>
        <tr>
          <th>Sass</th>
          <th>Figma variable</th>
          <th>References</th>
          <th>Value</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((t) => (
          <tr key={t.path}>
            <td>
              <code>{t.sass}</code>
            </td>
            <td>
              <code>{t.path.replaceAll('.', '/')}</code>
            </td>
            <td>
              <code>{t.reference}</code>
            </td>
            <td>
              {t.values ? (
                surfaces.map((s) => (
                  <span
                    key={s}
                    className="sb-dot"
                    title={`${s}: ${t.values?.[s]}`}
                    style={{ background: t.values?.[s], marginRight: '0.25rem' }}
                  />
                ))
              ) : (
                <code>{String(t.value)}</code>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
