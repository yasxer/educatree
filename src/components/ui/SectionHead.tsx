import { rich } from '@/lib/rich';
import { cx } from '@/lib/utils';

type Props = {
  eyebrow: string;
  title: string;
  sub?: string;
  /** title left, subtitle right on wide screens */
  row?: boolean;
  as?: 'h1' | 'h2';
  className?: string;
};

export default function SectionHead({ eyebrow, title, sub, row, as: Tag = 'h2', className }: Props) {
  const heading = (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <Tag>{rich(title)}</Tag>
    </>
  );
  return (
    <div className={cx('sec__head', row && 'sec__head--row', className)} data-reveal>
      {row ? <div>{heading}</div> : heading}
      {sub && <p className="sec__sub">{sub}</p>}
    </div>
  );
}
