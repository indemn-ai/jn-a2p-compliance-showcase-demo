
import { Badge } from "@/components/ui/badge";

const HeroSection = () => {
  return (
    <div className="text-center mb-16">
      <div className="flex justify-center mb-8">
        <img 
          src="/lovable-uploads/3a6b198e-8d65-4195-b0eb-8f8a4d9eda8a.png" 
          alt="Indemn Logo"
          className="h-16 w-auto"
        />
      </div>
      <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
        A2P 10DLC Compliance
      </Badge>
      <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
        Voice Agent SMS Compliance Demonstration
      </h1>
      <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
        Comprehensive overview of how our voice agent technology achieves A2P 10DLC campaign compliance 
        through proper opt-in processes and customer consent management.
      </p>
    </div>
  );
};

export default HeroSection;
