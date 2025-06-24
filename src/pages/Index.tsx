
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Check, Phone, MessageSquare, Plus } from "lucide-react";

const Index = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const conversationSteps = [
    {
      speaker: "Bonzah CSR",
      message: "As part of our service we can send you automated monthly text alerts regarding Twilio account payment activity. We will send two messages per month. Message and data rates may apply, depending on your mobile phone service plan.",
      type: "agent"
    },
    {
      speaker: "Bonzah CSR", 
      message: "At any time you can get more help by replying HELP to these texts, or you can opt out completely by replying STOP. Mobile Terms of Service are available at http://twil.io/terms and our Privacy Statement can be found at https://twil.io/privacy.",
      type: "agent"
    },
    {
      speaker: "Bonzah CSR",
      message: "Please reply with 'yes' or 'no' to indicate if you would like this service.",
      type: "agent"
    },
    {
      speaker: "Customer",
      message: "Yes please",
      type: "customer"
    },
    {
      speaker: "Bonzah CSR",
      message: "Great! We will send you a text message to confirm your enrollment here shortly.",
      type: "agent"
    }
  ];

  const messageSamples = [
    {
      id: 1,
      title: "Name Confirmation",
      message: "Hi this is Gabby, with CoverTree, checking in: Can you confirm I got your details right? \"{First Name} {Last Name}\" Reply with a correction to your full name or indicate \"yes\"."
    },
    {
      id: 2,
      title: "Email Verification", 
      message: "Can you also confirm I took email address down correctly? Sometimes long sequences get garbled, I'm sorry if I made any error: \"{email@address.com}\" Reply with a correction to your email or indicate \"yes\"."
    },
    {
      id: 3,
      title: "Policy Details Confirmation",
      message: "Hi this is Gabby, with Cover Tree, confirming your policy details you provided over the phone. Is everything here correct? \"{Policy Number}\" Reply with a correction using the identical format, or indicate \"yes\" and we'll continue the process of reviewing your details."
    },
    {
      id: 4,
      title: "Record Update Request",
      message: "Sorry that there's been some mistake in your records, let us remedy that! Please indicate the information you're looking to update like this example: the word \"Birthdate\" and then then the new information you want to replace the old with, in acceptable format (dd/mm/yyyy)."
    },
    {
      id: 5,
      title: "Identity Verification",
      message: "You have been emailed a one-time code, please verify so we can ensure your identity and sensitive information are protected."
    }
  ];

  const complianceAchievements = [
    {
      field: "Message Flow",
      description: "Our voice agent campaigns successfully implement all required message flow elements",
      achievements: [
        "Clear program description provided during voice calls (\"automated monthly text alerts regarding Twilio account payment activity\")",
        "Bonzah telephone number clearly identified to customers (+1 555-123-4567)", 
        "Organization identity prominently disclosed (\"This is Gabby with Bonzah/CoverTree\")",
        "Explicit opt-in language and fee disclosures integrated into agent scripts",
        "Privacy policy links automatically included in confirmation messages",
        "Complete terms and conditions coverage in our agent training protocols"
      ]
    },
    {
      field: "Campaign Description",
      description: "Our campaign objectives and user experience are clearly defined and compliant",
      achievements: [
        "Clear campaign objective: Customer service follow-up and account verification via SMS",
        "Documented end-user experience: Customers receive 2 monthly account status messages",
        "Direct lending specifications properly categorized and disclosed to carriers"
      ]
    },
    {
      field: "Opt-in Message Confirmation",
      description: "All opt-in confirmations include every required disclosure element",
      achievements: [
        "Comprehensive program description in every confirmation (\"automated monthly text alerts\")",
        "Customer care contact information clearly provided (phone number and support hours)",
        "Opt-out instructions included in all messages (\"Reply STOP to opt out\")",
        "Message frequency clearly disclosed (\"We will send two messages per month\")",
        "Standard \"Message and data rates may apply\" disclosure in every confirmation"
      ]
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

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    // Auto-start animation on page load
    const autoStart = setTimeout(() => {
      startAnimation();
    }, 1000);

    return () => clearTimeout(autoStart);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-12">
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

        {/* Compliance Overview with Accordion */}
        <Card className="mb-12 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg relative">
            <CardTitle className="text-2xl flex items-center justify-between">
              <span className="flex items-center gap-3">
                <Check className="h-6 w-6" />
                How We Achieve Compliance
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div 
                className="text-center p-6 rounded-lg bg-green-50 border border-green-200 cursor-pointer hover:bg-green-100 transition-colors"
                onClick={() => scrollToSection('webform-consent')}
              >
                <MessageSquare className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Webform Consent</h3>
                <p className="text-gray-600">Multiple touchpoints for consent collection through client webforms</p>
              </div>
              <div 
                className="text-center p-6 rounded-lg bg-blue-50 border border-blue-200 cursor-pointer hover:bg-blue-100 transition-colors"
                onClick={() => scrollToSection('voice-agent-demo')}
              >
                <Phone className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Voice Agent Opt-In</h3>
                <p className="text-gray-600">During voice calls, agents obtain explicit consent for SMS communications</p>
              </div>
              <div 
                className="text-center p-6 rounded-lg bg-purple-50 border border-purple-200 cursor-pointer hover:bg-purple-100 transition-colors"
                onClick={() => scrollToSection('message-samples')}
              >
                <Check className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Confirmation Messages</h3>
                <p className="text-gray-600">Immediate confirmation with all required disclosures and opt-out instructions</p>
              </div>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="compliance-details" className="border-none">
                <AccordionTrigger className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg px-6 py-4 hover:no-underline hover:from-blue-700 hover:to-indigo-700 transition-all [&[data-state=open]]:rounded-b-none">
                  <div className="flex items-center justify-between w-full">
                    <span className="text-lg font-semibold">Detailed Compliance Achievements</span>
                    <Plus className="h-5 w-5 shrink-0 transition-transform duration-200" />
                  </div>
                </AccordionTrigger>
                <AccordionContent className="bg-gray-50 rounded-b-lg px-6 pb-6 pt-2">
                  <div className="space-y-6 mt-4">
                    {complianceAchievements.map((achievement, index) => (
                      <div key={index} className="border rounded-lg p-6 bg-white">
                        <h3 className="font-bold text-xl mb-2 text-indigo-700">{achievement.field}</h3>
                        <p className="text-gray-600 mb-4">{achievement.description}</p>
                        <div className="space-y-2">
                          <h4 className="font-semibold text-gray-800">Our Achievements:</h4>
                          <ul className="space-y-2">
                            {achievement.achievements.map((item, achIndex) => (
                              <li key={achIndex} className="flex items-start gap-3">
                                <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Webform Consent Examples */}
        <Card id="webform-consent" className="mb-12 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-t-lg">
            <CardTitle className="text-2xl">Webform Consent Examples</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex justify-center">
              <div className="max-w-md w-full">
                <img 
                  src="/lovable-uploads/a6bbbd37-b0ee-40cd-be9c-e731441dc662.png" 
                  alt="Contact form with SMS consent opt-in checkbox and required disclosures"
                  className="w-full h-auto rounded-lg shadow-lg border border-gray-200"
                />
                <div className="mt-4 text-center">
                  <h4 className="font-semibold text-lg">Contact Form with SMS Consent</h4>
                  <p className="text-sm text-gray-600 mt-2">
                    Example of proper SMS opt-in implementation with required disclosures and consent checkboxes
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> This webform demonstrates proper A2P 10DLC compliance with clear consent language, 
                opt-out instructions, and required disclosures about message frequency and data rates.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Animated Voice Agent Demo */}
        <Card id="voice-agent-demo" className="mb-12 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-t-lg">
            <CardTitle className="text-2xl flex items-center justify-between">
              <span className="flex items-center gap-3">
                <Phone className="h-6 w-6" />
                Live Voice Agent Conversation Demo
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
                <div className="text-slate-700 font-medium">📞 Call in Progress - Bonzah Customer Service</div>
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

        {/* iPhone Message Samples Gallery */}
        <Card id="message-samples" className="mb-12 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-lg">
            <CardTitle className="text-2xl flex items-center gap-3">
              <MessageSquare className="h-6 w-6" />
              Customer Message Samples - iPhone Display
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <Carousel className="w-full max-w-5xl mx-auto">
              <CarouselContent>
                {messageSamples.map((sample) => (
                  <CarouselItem key={sample.id} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-4">
                      <AspectRatio ratio={9/19.5} className="bg-gradient-to-b from-gray-900 to-black rounded-[3rem] p-1 shadow-2xl">
                        <div className="w-full h-full bg-black rounded-[2.5rem] relative overflow-hidden">
                          {/* iPhone Screen Bezel */}
                          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
                          
                          {/* iPhone Screen Content */}
                          <div className="w-full h-full bg-white rounded-[2.5rem] p-6 flex flex-col">
                            {/* Status Bar */}
                            <div className="flex justify-between items-center text-black text-sm font-medium mb-4 pt-4">
                              <span>9:41</span>
                              <div className="flex items-center gap-1">
                                <div className="w-4 h-2 border border-black rounded-sm">
                                  <div className="w-3 h-1 bg-green-500 rounded-sm"></div>
                                </div>
                              </div>
                            </div>
                            
                            {/* Message Header */}
                            <div className="flex items-center gap-3 mb-4 pb-2 border-b border-gray-200">
                              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-sm font-bold">B</span>
                              </div>
                              <div>
                                <div className="font-semibold text-sm">Bonzah</div>
                                <div className="text-xs text-gray-500">+1 (555) 123-4567</div>
                              </div>
                            </div>
                            
                            {/* Message Content */}
                            <div className="flex-1 flex flex-col justify-center">
                              <div className="bg-gray-100 rounded-2xl rounded-bl-md p-3 mb-2 max-w-[85%]">
                                <p className="text-sm text-gray-900 leading-relaxed">{sample.message}</p>
                              </div>
                              <div className="text-xs text-gray-400 mb-4">Delivered</div>
                            </div>
                            
                            {/* Input Area */}
                            <div className="flex items-center gap-2 bg-gray-100 rounded-full p-2">
                              <div className="flex-1 bg-white rounded-full px-3 py-2">
                                <span className="text-gray-400 text-sm">Reply...</span>
                              </div>
                              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-sm">↑</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </AspectRatio>
                      <div className="mt-4 text-center">
                        <Badge variant="outline" className="mb-2">
                          Sample #{sample.id}
                        </Badge>
                        <h4 className="font-semibold text-sm">{sample.title}</h4>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center py-8 border-t border-gray-200">
          <p className="text-gray-600">
            This demonstration page showcases A2P 10DLC compliance measures for voice agent SMS communications.
            <br />
            For technical questions, please contact our compliance team.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
