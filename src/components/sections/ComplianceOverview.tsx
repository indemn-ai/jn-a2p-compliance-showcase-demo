import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Check, Phone, MessageSquare, Plus } from "lucide-react";
interface ComplianceOverviewProps {
  scrollToSection: (sectionId: string) => void;
}
const ComplianceOverview = ({
  scrollToSection
}: ComplianceOverviewProps) => {
  const complianceAchievements = [
    {
      field: "Message Flow",
      description: "Our voice agent campaigns successfully implement all required message flow elements",
      achievements: ["Clear program description provided during voice calls (\"delivering personalized SMS messages to support high performance AI capability.\")", "[Company Name] telephone number clearly idenfied to customers (+1 555-123-4567).", "Organization identity prominently disclosed (\"This is [Agent Name] with Bonzah/[Company Name]\")", "Explicit opt-in language and fee disclosures integrated into agent scripts", "Privacy policy links automatically included in confirmation messages", "Complete terms and conditions accessible to customers via HELP and our agent training protocols"]
    }, {
      field: "Campaign Description",
      description: "Our campaign objectives and user experience are clearly defined and compliant",
      achievements: ["Clear campaign objective: Customer service enhancement, account verification and interaction followup via SMS", "Documented end-user experience: Customers receive messages only in the context of live or recently completed conversations where consent was obtained"]
    }, {
      field: "Opt-in Message Confirmation",
      description: "All opt-in confirmations include every required disclosure element",
      achievements: ["Comprehensive program description in every confirmation (\"for enhanced customer service interaction\")", "Customer care contact information visible online (Voice AI phone number with 24-7 availability)", "Opt-out instructions included in all messages (\"Reply STOP to opt out\")", "Messaging context clearly disclosed (only ever \"in the context of live or recently completed conversations where we have obtained your consent\")", "Standard \"Message and data rates may apply\" disclosure in every confirmation"]
    }
  ];
  return (
    <div className="mb-12">
      <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
          <CardTitle className="text-3xl font-bold flex items-center gap-3">
            <Check className="h-6 w-6" />
            How We Achieve Compliance
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8">
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="space-y-6">
              {complianceAchievements.map((achievement, index) => (
                <div key={index} className="border rounded-lg p-6 bg-white">
                  <h3 className="text-2xl font-bold mb-2 text-primary">{achievement.field}</h3>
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
      </Card>
    </div>
  );
};
export default ComplianceOverview;
