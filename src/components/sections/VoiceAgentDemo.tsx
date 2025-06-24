
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Phone } from "lucide-react";

const VoiceAgentDemo = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const conversationSteps = [
    {
      speaker: "Service Representative",
      message: "As part of our enhanced customer service we offer personalized SMS messages to support high performance AI capability. We only ever send messages in the context of live or completed conversations where we have obtained your consent. Message and data rates may apply, depending on your mobile phone service plan.",
      type: "agent"
    },
    {
      speaker: "Service Representative", 
      message: "At any time you can get help by replying HELP to these texts and return to resume our voice-based conversation, or you can opt out completely by replying STOP. Mobile Terms of Service are available at http://twil.io/terms and our Privacy Statement can be found at https://twil.io/privacy.",
      type: "agent"
    },
    {
      speaker: "Service Representative",
      message: "Please reply with 'yes' or 'no' to indicate if you would like this service.",
      type: "agent"
    },
    {
      speaker: "Customer",
      message: "Yes please",
      type: "customer"
    },
    {
      speaker: "Service Representative",
      message: "Great! We will send you a text message to confirm your enrollment here shortly.",
      type: "agent"
    }
  ];

  const startAnimation = () => {
    setIsAnimating(true);
    setCurrentStep(0);
    
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= conversationSteps.length - 1) {
          clearInterval(timer);
          setTimeout(() => setIsAnimating(false), 2000);
          return prev;
        }
        return prev + 1;
      });
    }, 2500);
  };

  useEffect(() => {
    // Auto-start animation on page load
    const autoStart = setTimeout(() => {
      startAnimation();
    }, 1000);

    return () => clearTimeout(autoStart);
  }, []);

  return (
    <Card id="voice-agent-demo" className="mb-12 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader className="bg-gradient-to-r from-[#93C5FD] to-blue-500 text-white rounded-t-lg">
        <CardTitle className="text-2xl flex items-center justify-between">
          <span className="flex items-center gap-3">
            <Phone className="h-6 w-6" />
            Voice Agent Consent Protocol
          </span>
          <Button 
            onClick={startAnimation}
            variant="secondary"
            size="sm"
            disabled={isAnimating}
            className="bg-white/20 hover:bg-white/30 text-white border-white/30"
          >
            {isAnimating ? "Playing..." : "Replay Demo"}
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-8">
        <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-lg p-6 min-h-[400px] border border-slate-200 shadow-inner">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <div className="text-slate-700 font-medium">📞 Simulated Demo - Service Representative</div>
            <div className="ml-auto text-sm text-slate-500">Live</div>
          </div>
          <div className="space-y-4">
            {conversationSteps.map((step, index) => (
              <div 
                key={index}
                className={`transition-all duration-500 ${
                  index <= currentStep ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
                }`}
              >
                <div className={`p-4 rounded-xl shadow-sm border ${
                  step.type === 'agent' 
                    ? 'bg-white border-blue-200 ml-0 mr-8' 
                    : 'bg-blue-500 text-white border-blue-500 ml-8 mr-0'
                }`}>
                  <div className={`font-semibold mb-2 text-sm ${
                    step.type === 'agent' ? 'text-blue-700' : 'text-blue-100'
                  }`}>
                    {step.speaker}
                  </div>
                  <div className={step.type === 'agent' ? 'text-slate-700' : 'text-white'}>
                    {step.message}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {currentStep >= conversationSteps.length - 1 && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl animate-fade-in">
              <div className="text-green-700 font-semibold flex items-center gap-2">
                <Check className="h-5 w-5" />
                Compliance Achieved!
              </div>
              <div className="text-green-600 text-sm mt-1">
                Customer has provided explicit verbal consent for SMS communications with all required disclosures.
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default VoiceAgentDemo;
