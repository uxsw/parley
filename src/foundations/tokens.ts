import data from '../generated/tokens.json';

export interface Token {
  name: string;
  sass: string;
  path: string;
  type: string;
  tier: 'primitive' | 'foundation' | 'semantic' | 'component';
  description: string;
  value?: string | number;
  reference?: string;
  values?: Record<string, string>;
  references?: Record<string, string>;
}

export const surfaces = data.surfaces;
export const tokens = data.tokens as Token[];
export const byPrefix = (prefix: string) => tokens.filter((t) => t.path.startsWith(prefix));
