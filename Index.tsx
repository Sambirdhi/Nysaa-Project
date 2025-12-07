import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { BarChart3, ArrowRight } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="text-center max-w-2xl px-4">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-primary to-secondary mb-6 shadow-lg">
          <BarChart3 className="w-10 h-10 text-primary-foreground" />
        </div>
        <h1 className="text-5xl font-bold text-foreground mb-4">Retail Forecast Dashboard</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Powerful analytics and insights for your apparel retail business
        </p>
        <Button size="lg" onClick={() => navigate('/auth')} className="gap-2 shadow-lg">
          Get Started
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default Index;
