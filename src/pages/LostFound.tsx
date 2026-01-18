import { useState } from 'react';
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import Navbar from '@/components/Navbar';
import LostFoundCard from '@/components/LostFoundCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import { storage, LostFoundItem } from '@/lib/storage';
import { AlertTriangle, MapPin, FileText } from 'lucide-react';

const LostFound = () => {
  const [items, setItems] = useState(storage.getLostFound());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: '' as LostFoundItem['status'] | '',
    location: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.status) return;

    setLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Add item to storage
    const newItem = storage.addLostFound({
      name: formData.name,
      description: formData.description,
      status: formData.status,
      location: formData.location,
    });

    setItems([newItem, ...items]);
    setLoading(false);
    setIsModalOpen(false);
    setFormData({ name: '', description: '', status: '', location: '' });
    alert(`${formData.status} item reported successfully!`);
  };

  const lostItems = items.filter((item) => item.status === 'Lost');
  const foundItems = items.filter((item) => item.status === 'Found');

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 animate-fade-in">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Lost & Found
              </h1>
              <p className="text-muted-foreground mt-1">
                Report or find lost items on campus
              </p>
            </div>

            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
              <DialogTrigger asChild>
                <Button variant="danger" size="lg">
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  Report Item
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md bg-card">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-3 text-xl">
                    <div className="w-10 h-10 bg-danger/10 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-danger" />
                    </div>
                    Report an Item
                  </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-5 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="itemName" className="text-foreground font-medium">
                      Item Name
                    </Label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="itemName"
                        type="text"
                        placeholder="e.g., Black Backpack"
                        required
                        className="pl-10 h-12"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="itemDescription" className="text-foreground font-medium">
                      Description
                    </Label>
                    <Textarea
                      id="itemDescription"
                      placeholder="Describe the item in detail..."
                      required
                      className="min-h-[80px] resize-none"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="status" className="text-foreground font-medium">
                      Status
                    </Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value) =>
                        setFormData({
                          ...formData,
                          status: value as LostFoundItem['status'],
                        })
                      }
                      required
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Is this item lost or found?" />
                      </SelectTrigger>
                      <SelectContent className="bg-card">
                        <SelectItem value="Lost">Lost - I'm looking for this</SelectItem>
                        <SelectItem value="Found">Found - I found this item</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-foreground font-medium">
                      Location
                    </Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="location"
                        type="text"
                        placeholder="e.g., Library - 2nd Floor"
                        required
                        className="pl-10 h-12"
                        value={formData.location}
                        onChange={(e) =>
                          setFormData({ ...formData, location: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="danger"
                    size="lg"
                    className="w-full h-12"
                    disabled={loading || !formData.status}
                  >
                    {loading ? (
                      <>
                        <LoadingSpinner size="sm" className="mr-2" />
                        Submitting...
                      </>
                    ) : (
                      'Submit Report'
                    )}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Lost Items Section */}
          <div className="mb-10">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="text-danger">🔍</span> Lost Items
              <span className="text-sm font-normal text-muted-foreground">
                ({lostItems.length})
              </span>
            </h2>
            {lostItems.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {lostItems.map((item, index) => (
                  <div
                    key={item.id}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <LostFoundCard item={item} />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8 bg-card rounded-xl">
                No lost items reported. That's good news!
              </p>
            )}
          </div>

          {/* Found Items Section */}
          <div>
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="text-success">✅</span> Found Items
              <span className="text-sm font-normal text-muted-foreground">
                ({foundItems.length})
              </span>
            </h2>
            {foundItems.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {foundItems.map((item, index) => (
                  <div
                    key={item.id}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <LostFoundCard item={item} />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8 bg-card rounded-xl">
                No found items reported yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LostFound;
