import abbeyDonkey from '@/assets/loaders/film/l-armes-abbey/l-armes-abbey-02.webp';
import {berithArt} from '../play/berithArt';
import { destinyArt } from '@/components/play/destinyArt';
import { HellscapeUpkeepGuide } from "./HellscapeUpkeepGuide";
import { podarchArt } from '../play/podarchArt';
import { WolfeSetupReference } from './WolfeSetupReference';
import { GrovesBoard } from "../play/GrovesBoard";
import { RuleBlock as RuleBlockType, GlossaryTerm as GlossaryTermType } from '@/data/rules/types';
import { GlossaryTerm } from './GlossaryTerm';
import { AlertTriangle, Info, Lightbulb, Pencil } from 'lucide-react';

interface RuleBlockProps {
  block: RuleBlockType;
  jumpId?: string;
  inModal?: boolean;
  glossary: GlossaryTermType[];
  onJumpTo: (sectionId: string) => void;
}

// Replace glossary terms in a string with React nodes (case-insensitive, longest match first).
function renderText(text: string, glossary: GlossaryTermType[], onJumpTo: (id: string) => void): React.ReactNode {
  if (glossary.length === 0) return text;
  const terms = [...glossary].sort((a, b) => b.term.length - a.term.length);
  const pattern = new RegExp(`\\b(${terms.map((t) => t.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'gi');

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const used = new Set<string>();

  while ((match = pattern.exec(text)) !== null) {
    const matched = match[0];
    const lowerKey = matched.toLowerCase();
    const term = terms.find((t) => t.term.toLowerCase() === lowerKey);
    if (!term || used.has(term.id)) continue;
    used.add(term.id);
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    parts.push(
      <GlossaryTerm key={`${term.id}-${match.index}`} term={term} onJumpTo={onJumpTo} />
    );
    lastIndex = match.index + matched.length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts.length > 0 ? parts : text;
}

const calloutStyles: Record<string, { className: string; icon: React.ReactNode; defaultTitle: string }> = {
  note: {
    className: 'callout-note',
    icon: <Info className="w-3.5 h-3.5" />,
    defaultTitle: 'Note',
  },
  critical: {
    className: 'callout-critical',
    icon: <AlertTriangle className="w-3.5 h-3.5" />,
    defaultTitle: 'Critical',
  },
  designer: {
    className: 'callout-designer',
    icon: <Pencil className="w-3.5 h-3.5" />,
    defaultTitle: "Designer's Note",
  },
  tip: {
    className: 'callout-tip',
    icon: <Lightbulb className="w-3.5 h-3.5" />,
    defaultTitle: 'Tip',
  },
};

function RuleRecords({ block, renderCell, jumpId }: {
  block: Extract<RuleBlockType, { type: 'table' }>;
  renderCell: (text: string) => React.ReactNode;
  jumpId?: string;
}) {
  const placements = block.modalLayout === 'placements';
  return (
    <ul className="rule-records" role="list" data-placements={placements || undefined} aria-label={block.headers[0]}>
      {block.rows.map(([name, ...fields], index) => (
        <li key={index} className="rule-record"
          id={jumpId ? `${jumpId}-row-${index}` : undefined} tabIndex={jumpId ? -1 : undefined}>
          <strong className="rule-record-title">{renderCell(name)}</strong>
          <dl className="rule-record-fields">
            {fields.map((value, column) => {
              const label = block.headers[column + 1];
              const isPlacementList = placements && column === fields.length - 1;
              return (
                <div key={column} data-placement-list={isPlacementList || undefined} data-copy-count={label === 'Copies' || undefined}>
                  <dt>{label}</dt>
                  <dd>
                    {isPlacementList
                      ? <ul role="list">{value.split('; ').map((item) => <li key={item}>{renderCell(item)}</li>)}</ul>
                      : renderCell(value)}
                  </dd>
                </div>
              );
            })}
          </dl>
        </li>
      ))}
    </ul>
  );
}

export const RuleBlock = ({ block, glossary, onJumpTo, jumpId, inModal }: RuleBlockProps) => {
  switch (block.type) {
    case "hellscape-upkeep": return <HellscapeUpkeepGuide />;
    case 'destiny-photos':
    case 'berith-photos':
    case 'podarch-photos': return <div className="podarch-rule-stills">{block.photos.map(p=><figure key={p.id}>
      <img src={block.type==='berith-photos'?berithArt(p.id).src:block.type==='destiny-photos'?destinyArt(p.id).src:podarchArt(p.id).src} loading="lazy" decoding="async" alt="" width="508" height="252"/><figcaption>{p.label}</figcaption></figure>)}</div>;
    case 'abbey-donkey':return <figure><img className="w-full rounded-md" src={abbeyDonkey} alt="The Donkey in the Cloister" width="606" height="370" /><figcaption>With the Padlock Key, the Donkey may move with you.</figcaption></figure>;
    case "wolfe-setups": return <WolfeSetupReference/>;
    case "groves-setup": return <GrovesBoard setup={block.setup}/>;
    case 'link': return <a className="underline underline-offset-4" href={block.url} target="_blank" rel="noreferrer">{block.text}</a>;
    case 'paragraph':
      return (
        <p className="rule-paragraph text-foreground/90 leading-7 type-body-sm">
          {renderText(block.text, glossary, onJumpTo)}
        </p>
      );

    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul';
      return (
        <Tag
          className={`${block.ordered ? 'list-decimal' : 'list-disc'} pl-6 space-y-1.5 text-foreground/90 type-body-sm marker:text-primary/70`}
        >
          {block.items.map((item, i) => (
            <li key={i} className="leading-relaxed">
              {renderText(item, glossary, onJumpTo)}
            </li>
          ))}
        </Tag>
      );
    }

    case 'heading': {
      const Tag = block.level === 2 ? 'h3' : 'h4';
      return (
        <Tag id={jumpId} tabIndex={jumpId ? -1 : undefined} className="font-title text-base sm:text-lg text-secondary uppercase tracking-wide mt-5 mb-1 flex items-center gap-2 before:content-[''] before:block before:w-1.5 before:h-4 before:bg-secondary/70">
          {block.text}
        </Tag>
      );
    }

    case 'callout': {
      const variant = block.variant ?? 'note';
      const style = calloutStyles[variant];
      return (
        <div className={`rule-callout ${style.className} my-3`}>
          <span className="rule-callout-stamp type-micro uppercase">
            {variant === 'critical' ? 'Warning' : variant === 'tip' ? 'Case Note' : 'Archive Ref'}
          </span>
          <div className="rule-callout-header">
            {style.icon}
            <span className="type-caption uppercase">
              {block.title ?? style.defaultTitle}
            </span>
          </div>
          <p className="type-body-sm leading-relaxed">
            {renderText(block.text, glossary, onJumpTo)}
          </p>
        </div>
      );
    }

    case 'example':
      return (
        <div className="rule-example my-3">
          <span className="rule-callout-stamp type-micro uppercase">
            Case Note
          </span>
          <div className="rule-example-stamp">
            <span className="type-caption uppercase">
              ◉ Example
            </span>
            <span className="type-caption uppercase text-muted-foreground">
              {block.title}
            </span>
          </div>
          <p className="type-body-sm text-foreground/85 italic leading-relaxed mt-1.5">
            {renderText(block.text, glossary, onJumpTo)}
          </p>
        </div>
      );

    case 'table': {
      const renderCell = (text: string) => renderText(text, glossary, onJumpTo);
      const layout = inModal ? block.modalLayout ?? 'responsive' : undefined;
      if (layout === 'records' || layout === 'placements') {
        return <RuleRecords block={block} renderCell={renderCell} jumpId={layout === 'placements' ? jumpId : undefined} />;
      }

      const table = (
        <div className="rule-table-wrap my-3" data-comparison={layout === 'comparison' || undefined}>
          <table className="rule-table w-full type-label">
            <thead>
              <tr>
                {block.headers.map((h, i) => (
                  <th key={i} scope="col" className="type-caption uppercase">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => inModal && j === 0
                    ? <th key={j} scope="row" className="align-top">{renderCell(cell)}</th>
                    : <td key={j} className="align-top">{renderCell(cell)}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

      return layout === 'responsive' ? (
        <div className="rule-table-block">
          {table}
          <RuleRecords block={block} renderCell={renderCell} />
        </div>
      ) : table;
    }

    default:
      return null;
  }
};
