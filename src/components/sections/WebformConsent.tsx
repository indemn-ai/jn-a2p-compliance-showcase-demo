
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const WebformConsent = () => {
  return (
    <Card id="webform-consent" className="mb-12 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader className="bg-gradient-to-r from-[#93C5FD] to-blue-500 text-white rounded-t-lg">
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
  );
};

export default WebformConsent;
