import { LostFoundItem, formatTimeAgo } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import { Search, CheckCircle, MapPin } from 'lucide-react';

interface LostFoundCardProps {
  item: LostFoundItem;
}

const LostFoundCard = ({ item }: LostFoundCardProps) => {
  const isLost = item.status === 'Lost';

  return (
    <div
      className={`bg-card rounded-xl p-5 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 animate-fade-in border-l-4 ${
        isLost ? 'border-danger' : 'border-success'
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            isLost ? 'bg-danger/10' : 'bg-success/10'
          }`}
        >
          {isLost ? (
            <Search className="w-6 h-6 text-danger" />
          ) : (
            <CheckCircle className="w-6 h-6 text-success" />
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`text-xs font-bold px-2 py-0.5 rounded ${
                isLost
                  ? 'bg-danger/10 text-danger'
                  : 'bg-success/10 text-success'
              }`}
            >
              {isLost ? '🔍 LOST' : '✅ FOUND'}
            </span>
          </div>
          <h3 className="font-bold text-lg text-foreground mb-2">{item.name}</h3>
          <p className="text-muted-foreground text-sm mb-3">{item.description}</p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-4">
            <MapPin className="w-3 h-3" />
            {item.location}
            <span className="mx-2">•</span>
            {formatTimeAgo(item.createdAt)}
          </div>
          <Button
            variant={isLost ? 'danger' : 'success'}
            size="sm"
            className="w-full"
          >
            {isLost ? 'Claim Item' : 'Contact Finder'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LostFoundCard;
