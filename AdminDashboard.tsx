import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="flex items-center text-sm text-gray-500 mb-8" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <div key={item.path} className="flex items-center">
          {index > 0 && <ChevronRight size={16} className="mx-2" />}
          {index === items.length - 1 ? (
            <span className="font-medium text-gray-900" aria-current="page">{item.label}</span>
          ) : (
            <Link to={item.path} className="hover:text-gray-900">{item.label}</Link>
          )}
        </div>
      ))}
    </nav>
  );
}
