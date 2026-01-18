import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Navbar from '@/components/Navbar';
import LoadingSpinner from '@/components/LoadingSpinner';
import { storage, Resource } from '@/lib/storage';
import { ArrowLeft, Upload, FileText } from 'lucide-react';

const categories: Resource['category'][] = ['Notes', 'Book', 'Paper', 'Tutorial'];

const categoryImages: Record<string, string> = {
  Notes: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&h=250&fit=crop',
  Book: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=250&fit=crop',
  Paper: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=400&h=250&fit=crop',
  Tutorial: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop',
};

const CreateResource = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '' as Resource['category'] | '',
    imageUrl: '',
  });

  const user = storage.getUser();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.category) return;

    setLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Add resource to storage
    storage.addResource({
      title: formData.title,
      description: formData.description,
      category: formData.category,
      image: formData.imageUrl || categoryImages[formData.category],
      author: user?.username || 'Anonymous',
    });

    setLoading(false);
    alert('Resource shared successfully!');
    navigate('/resources');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-2xl">
          {/* Back Link */}
          <Link
            to="/resources"
            className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Resources
          </Link>

          <div className="bg-card rounded-2xl p-8 card-shadow animate-fade-in">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-success/10 rounded-xl flex items-center justify-center">
                <FileText className="w-7 h-7 text-success" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  Share a Resource
                </h1>
                <p className="text-muted-foreground">
                  Help your peers by sharing study materials
                </p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-foreground font-medium">
                  Title
                </Label>
                <Input
                  id="title"
                  type="text"
                  placeholder="e.g., Data Structures Complete Notes"
                  required
                  className="h-12"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-foreground font-medium">
                  Description
                </Label>
                <Textarea
                  id="description"
                  placeholder="Describe what this resource contains..."
                  required
                  className="min-h-[120px] resize-none"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category" className="text-foreground font-medium">
                  Category
                </Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) =>
                    setFormData({ ...formData, category: value as Resource['category'] })
                  }
                  required
                >
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent className="bg-card">
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image" className="text-foreground font-medium">
                  Image URL (Optional)
                </Label>
                <div className="relative">
                  <Upload className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="image"
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    className="pl-10 h-12"
                    value={formData.imageUrl}
                    onChange={(e) =>
                      setFormData({ ...formData, imageUrl: e.target.value })
                    }
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Leave empty to use a default image based on category
                </p>
              </div>

              <Button
                type="submit"
                variant="success"
                size="lg"
                className="w-full h-12 mt-4"
                disabled={loading || !formData.category}
              >
                {loading ? (
                  <>
                    <LoadingSpinner size="sm" className="mr-2" />
                    Sharing Resource...
                  </>
                ) : (
                  'Share Resource'
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateResource;
