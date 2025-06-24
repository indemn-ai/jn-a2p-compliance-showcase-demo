
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Check, Phone, MessageSquare, Plus } from "lucide-react";

interface ComplianceOverviewProps {
  scrollToSection: (sectionId: string) => void;
}

const ComplianceOverview = ({ scrollToSection }: ComplianceOverviewProps) => {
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

  return (
    <div className="mb-12">
      {/* Card container with accordion */}
      <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="compliance-details" className="border-none">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg relative">
              <AccordionTrigger className="hover:no-underline p-0 [&>svg]:hidden">
                <CardTitle className="text-2xl flex items-center justify-between w-full">
                  <span className="flex items-center gap-3">
                    <Check className="h-6 w-6" />
                    How We Achieve Compliance
                  </span>
                  <Plus className="h-5 w-5 shrink-0 transition-transform duration-200 data-[state=open]:rotate-45" />
                </CardTitle>
              </AccordionTrigger>
            </CardHeader>

            {/* Static compliance methods grid - always visible within the card */}
            <div className="p-8 pb-0">
              <div className="grid md:grid-cols-3 gap-6">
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
            </div>

            <AccordionContent className="p-0">
              <CardContent className="p-8 pt-0">
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="space-y-6">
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
                </div>
              </CardContent>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Card>
    </div>
  );
};

export default ComplianceOverview;
