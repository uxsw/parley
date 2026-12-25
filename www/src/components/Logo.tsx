import mark from '../../../brand/parley-mark-inline.svg?raw';
import wordmark from '../../../brand/parley-wordmark.svg?raw';

// The brand files, drawn into the page so they take its colours. The header's link has the name, so
// each drawing gives up its own.
const drawing = (svg: string) => ({
  __html: svg.replace(/<\?xml.*?\?>|<!--.*?-->/gs, '').replace(/ (role|aria-label)="[^"]*"/g, ''),
});

export const Logo = () => (
  <span className="site-logo" aria-hidden="true">
    <span className="site-logo__mark" dangerouslySetInnerHTML={drawing(mark)} />
    <span className="site-logo__word" dangerouslySetInnerHTML={drawing(wordmark)} />
  </span>
);
