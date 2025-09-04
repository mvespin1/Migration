import { FC } from 'react';

type Props = {
  title: string;
  subtitle?: string;
};

const Article: FC<Props> = ({ title, subtitle }) => {
  return (
    <div className="border rounded-lg p-4 my-4 shadow-md bg-white">
      <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
      {subtitle && <p className="text-gray-600 mt-2">{subtitle}</p>}
    </div>
  );
};

export default Article;

