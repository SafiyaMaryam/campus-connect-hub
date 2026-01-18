import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Navbar from '@/components/Navbar';
import ResourceCard from '@/components/ResourceCard';
import { storage } from '@/lib/storage';
import { Plus, Search } from 'lucide-react';

const Resources = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const resources = storage.getResources();

  const filteredResources = useMemo(() => {
    if (!searchQuery.trim()) return resources;
    
    const query = searchQuery.toLowerCase();
    return resources.filter(
      (resource) =>
        resource.title.toLowerCase().includes(query) ||
        resource.description.toLowerCase().includes(query) ||
        resource.category.toLowerCase().includes(query) ||
        resource.author.toLowerCase().includes(query)
    );
  }, [resources, searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 animate-fade-in">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Shared Resources
              </h1>
              <p className="text-muted-foreground mt-1">
                Browse and share study materials with your peers
              </p>
            </div>
            <Link to="/resources/create">
              <Button variant="success" size="lg">
                <Plus className="w-5 h-5 mr-2" />
                Share Resource
              </Button>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="relative mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="🔍 Search notes, books, past papers..."
              className="pl-12 h-14 text-lg rounded-xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Resources Grid */}
          {filteredResources.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
              {filteredResources.map((resource, index) => (
                <div
                  key={resource.id}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ResourceCard resource={resource} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                No resources found
              </h3>
              <p className="text-muted-foreground">
                {searchQuery
                  ? `No results for "${searchQuery}". Try a different search.`
                  : 'Be the first to share a resource!'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Resources;
