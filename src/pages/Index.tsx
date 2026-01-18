import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import { BookOpen, Search, Calendar, Users, TrendingDown, Package } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Share Study Materials',
    description: 'Exchange notes, textbooks, and study guides with fellow students.',
  },
  {
    icon: Search,
    title: 'Lost & Found',
    description: 'Report or find lost items on campus quickly and easily.',
  },
  {
    icon: Calendar,
    title: 'Campus Events',
    description: 'Stay updated with upcoming events and activities.',
  },
];

const stats = [
  { icon: Users, value: '500+', label: 'Students' },
  { icon: TrendingDown, value: '40%', label: 'Textbook Cost Saved' },
  { icon: Package, value: '100+', label: 'Resources Shared' },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="gradient-hero pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-extrabold text-primary-foreground mb-6 leading-tight">
              Share Resources,
              <br />
              Build Community
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
              Your Campus Resource-Sharing Platform
            </p>
            <Link to="/register">
              <Button variant="hero" size="xl" className="animate-float">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Decorative Elements */}
          <div className="mt-16 relative">
            <div className="absolute -top-10 left-1/4 w-20 h-20 bg-primary-foreground/10 rounded-full blur-xl"></div>
            <div className="absolute -top-5 right-1/4 w-32 h-32 bg-primary-foreground/10 rounded-full blur-xl"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 -mt-10">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-8 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-secondary">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-4xl font-extrabold text-foreground mb-2">
                  {stat.value}
                </h3>
                <p className="text-muted-foreground font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Join hundreds of students already sharing resources on LocalBridge.
          </p>
          <Link to="/register">
            <Button variant="default" size="lg">
              Create Your Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-primary-foreground font-bold text-lg">LocalBridge</span>
          </div>
          <p className="text-muted">
            © 2024 LocalBridge. Made with ❤️ for students.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
