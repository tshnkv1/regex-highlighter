import { useState, useMemo, type FC } from 'react';
import { highlightMatches } from '../utils/highlight';

const patternInitialValue = '(test)';
const initialFlag = 'gi';
const initialText = 'This is a test text. Testing regex!';

export const RegexTester: FC = () => {
  const [pattern, setPattern] = useState<string>(patternInitialValue);
  const [flags, setFlags] = useState<string>(initialFlag);
  const [text, setText] = useState<string>(initialText);

  const result = useMemo(
    () => highlightMatches(text, pattern, flags),
    [text, pattern, flags],
  );

  const toggleFlag = (flag: string): void =>
    setFlags((prev) =>
      prev.includes(flag) ? prev.replace(flag, '') : prev + flag,
    );

  const renderFlagsRow = () =>
    ['g', 'i', 'm', 's', 'u', 'y'].map((f) => (
      <label key={f}>
        <input
          type="checkbox"
          checked={flags.includes(f)}
          onChange={() => toggleFlag(f)}
        />{' '}
        {f}
      </label>
    ));

  const renderResults = () =>
    result.parts.map((p, i) =>
      p.highlighted ? (
        <mark key={i}>{p.text}</mark>
      ) : (
        <span key={i}>{p.text}</span>
      ),
    );

  return (
    <section className="panel">
      <div className="grid">
        <div className="inputs">
          <div className="field">
            <label htmlFor="pattern">Regex pattern</label>
            <input
              id="pattern"
              type="text"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="Enter regex pattern"
            />
            <div className="flags-row">{renderFlagsRow()}</div>
          </div>

          <div className="field">
            <label htmlFor="text">Test text</label>
            <textarea
              id="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste any text here..."
            />
          </div>
        </div>

        <div className="field">
          <label>Output</label>
          <div className="output" aria-live="polite">
            {result.error ? (
              <div className="error">{result.error}</div>
            ) : (
              renderResults()
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
