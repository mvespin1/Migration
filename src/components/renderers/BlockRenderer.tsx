import { getBlock } from './registry';

type Sys = {
  id: string;
  contentType?: { sys: { id: string } };
};

type EntryLike = {
  sys: Sys;
  fields?: Record<string, unknown>;
};

type Props = {
  items: EntryLike[];
};

export default function BlockRenderer({ items }: Props) {
  return (
    <div>
      {items.map((item) => {
        const typeId = item.sys.contentType?.sys.id;
        if (!typeId) return null;
        const Cmp = getBlock(typeId);
        if (!Cmp) return null;
        return <Cmp key={item.sys.id} {...item.fields} />;
      })}
    </div>
  );
}

