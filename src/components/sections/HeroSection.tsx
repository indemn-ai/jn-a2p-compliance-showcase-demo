
import { Badge } from "@/components/ui/badge";

const HeroSection = () => {
  return (
    <div className="text-center mb-16">
      <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
        A2P 10DLC Compliance
      </Badge>
      <h1 className="text-5xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
        Voice Agent SMS Compliance Demonstration
      </h1>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
        Comprehensive overview of how our voice agent technology achieves A2P 10DLC campaign compliance 
        through proper opt-in processes and customer consent management.
      </p>
    </div>
  );
};

export default HeroSection;
