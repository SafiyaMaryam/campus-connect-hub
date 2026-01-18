import { Resource, formatTimeAgo } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';

interface ResourceCardProps {
  resource: Resource;
}

const categoryColors: Record<string, string> = {
  Notes: 'bg-primary text-primary-foreground',
  Book: 'bg-success text-success-foreground',
  Paper: 'bg-warning text-warning-foreground',
  Tutorial: 'bg-danger text-danger-foreground',
};

const ResourceCard = ({ resource }: ResourceCardProps) => {
  return (
    <div className="bg-card rounded-xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 animate-fade-in">
      <div className="relative h-48 overflow-hidden">
        <img
          src={resource.image}
          alt={resource.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[resource.category]}`}>
          {resource.category.toUpperCase()}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-lg text-foreground mb-2 line-clamp-1">
          {resource.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {resource.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Posted by <span className="font-medium text-foreground">{resource.author}</span> • {formatTimeAgo(resource.createdAt)}
          </span>
          <Button variant="default" size="sm">
            <Eye className="w-4 h-4 mr-1" />
            View
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;
