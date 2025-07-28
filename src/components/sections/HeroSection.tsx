
import { Badge } from "@/components/ui/badge";

const HeroSection = () => {
  return (
    <div className="mb-16">
      <div className="flex items-center mb-8">
        <a href="https://www.indemn.ai" target="_blank" rel="noopener noreferrer">
          <img 
            src="/lovable-uploads/3a6b198e-8d65-4195-b0eb-8f8a4d9eda8a.png" 
            alt="Indemn Logo"
            className="w-[140px] h-auto"
          />
        </a>
      </div>
      <div className="max-w-2xl">
        <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
          A2P 10DLC Compliance
        </Badge>
        <h1 className="text-5xl font-bold mb-6 text-primary">
          Voice Agent SMS Compliance Demonstration
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Comprehensive overview of how our voice agent technology achieves A2P 10DLC campaign compliance 
          through proper opt-in processes and customer consent management.
        </p>
      </div>
    </div>
  );
};

export default HeroSection;
