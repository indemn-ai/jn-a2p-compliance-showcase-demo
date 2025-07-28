import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Phone, MessageSquare } from "lucide-react";

interface FeaturesNavigationProps {
  scrollToSection: (sectionId: string) => void;
}

const FeaturesNavigation = ({ scrollToSection }: FeaturesNavigationProps) => {
  const features = [
    {
      id: "webform-consent",
      title: "Webform Consent",
      description: "Multiple touchpoints for consent collection through client webforms",
      icon: FileText
    },
    {
      id: "voice-agent-demo", 
      title: "Voice Agent Opt-In",
      description: "During voice calls, agents obtain explicit consent for SMS communications",
      icon: Phone
    },
    {
      id: "message-samples",
      title: "Confirmation Messages", 
      description: "Immediate confirmation with all required disclosures and opt-out instructions",
      icon: MessageSquare
    }
  ];

  return (
    <div className="mb-12">
      <div className="grid md:grid-cols-3 gap-6">
        {features.map((feature) => (
          <Card key={feature.id} className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6 text-left">
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {feature.description}
              </p>
              <Button 
                onClick={() => scrollToSection(feature.id)}
                className="w-fit"
                variant="outline"
              >
                View details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default FeaturesNavigation;