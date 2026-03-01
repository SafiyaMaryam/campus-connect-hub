import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  attendees: number;
}

const sampleEvents: Event[] = [
  {
    id: 1,
    title: 'Tech Talk: AI in Education',
    description: 'Join us for an insightful session on how artificial intelligence is transforming the education sector.',
    date: '2024-02-15',
    time: '3:00 PM',
    location: 'Auditorium Hall A',
    category: 'Technology',
    attendees: 45,
  },
  {
    id: 2,
    title: 'Campus Book Fair',
    description: 'Explore thousands of books at discounted prices. Trade your old books for new ones!',
    date: '2024-02-18',
    time: '10:00 AM',
    location: 'Central Library Grounds',
    category: 'Academic',
    attendees: 120,
  },
  {
    id: 3,
    title: 'Coding Hackathon 2024',
    description: '24-hour coding challenge with exciting prizes. Form teams of 4 and build innovative solutions.',
    date: '2024-02-22',
    time: '9:00 AM',
    location: 'Computer Science Block',
    category: 'Competition',
    attendees: 80,
  },
  {
    id: 4,
    title: 'Cultural Night Festival',
    description: 'Celebrate diversity with music, dance, and food from different cultures around the world.',
    date: '2024-02-25',
    time: '6:00 PM',
    location: 'Open Air Theatre',
    category: 'Cultural',
    attendees: 200,
  },
  {
    id: 5,
    title: 'Career Guidance Workshop',
    description: 'Industry experts share insights on career paths, resume building, and interview preparation.',
    date: '2024-02-28',
    time: '2:00 PM',
    location: 'Seminar Hall 2',
    category: 'Career',
    attendees: 60,
  },
  {
    id: 6,
    title: 'Sports Day 2024',
    description: 'Annual sports event featuring athletics, team sports, and fun games for everyone.',
    date: '2024-03-02',
    time: '8:00 AM',
    location: 'Sports Complex',
    category: 'Sports',
    attendees: 300,
  },
];

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    Technology: 'bg-primary',
    Academic: 'bg-success',
    Competition: 'bg-accent text-accent-foreground',
    Cultural: 'bg-primary/80',
    Career: 'bg-success/80',
    Sports: 'bg-danger',
  };
  return colors[category] || 'bg-muted';
};

const Events = () => {
  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Campus Events</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay updated with all the exciting events happening on campus. Join, participate, and make memories!
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleEvents.map((event) => (
            <Card key={event.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg font-semibold line-clamp-2 group-hover:text-primary transition-colors">
                    {event.title}
                  </CardTitle>
                  <Badge className={`${getCategoryColor(event.category)} text-white shrink-0`}>
                    {event.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {event.description}
                </p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-4 h-4 text-primary" />
                    <span>{event.attendees} attending</span>
                  </div>
                </div>

                <Button className="w-full" variant="success">
                  Register Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Events;
