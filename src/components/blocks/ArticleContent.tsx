import MarkdownContent from "@/components/ui/markdown-content";

type Props = {
  body?: string;
  tabTitle?: string;
};

export default function ArticleContent({ body, tabTitle }: Props) {
  return (
    <section className="border rounded-lg p-6 my-4 bg-white shadow-sm">
      {tabTitle && (
        <h3 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
          {tabTitle}
        </h3>
      )}
      {body && <MarkdownContent content={body} />}
    </section>
  );
}

