import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { MessageSquare } from "lucide-react";

const MessageSamplesCarousel = () => {
  const messageSamples = [
    {
      id: 1,
      title: "Name Confirmation",
      message: "Hi this is [Agent Name], with [Company Name], checking in: Can you confirm I got your details right? \"{First Name} {Last Name}\" Reply with a correction to your full name or indicate \"yes\"."
    },
    {
      id: 2,
      title: "Email Verification", 
      message: "This is [Agent Name], Can you confirm I took your email address down correctly? Sometimes long sequences get garbled, I'm sorry if I made any error: \"{email@address.com}\" Reply with a correction to your email or indicate \"yes\"."
    },
    {
      id: 3,
      title: "Policy Details Confirmation",
      message: "Hi this is [Agent Name], with [Company Name], confirming your policy details you provided over the phone. Is everything here correct? \"{Policy Number}\" Reply with a correction using the identical format, or indicate \"yes\" and we'll continue the process of reviewing your details."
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

  return (
    <Card id="message-samples" className="mb-12 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
        <CardTitle className="text-3xl font-bold flex items-center gap-3">
          <MessageSquare className="h-6 w-6" />
          Confirmation Message Examples
        </CardTitle>
      </CardHeader>
      <CardContent className="p-8">
        <Carousel 
          className="w-full max-w-5xl mx-auto"
          opts={{
            align: "start",
            loop: true,
            skipSnaps: false,
            dragFree: false,
            slidesToScroll: 1,
          }}
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {messageSamples.map((sample) => (
              <CarouselItem key={sample.id} className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                <div className="p-4">
                  <div className="mb-4 text-center">
                    <Badge variant="outline" className="mb-2">
                      Sample #{sample.id}
                    </Badge>
                    <h4 className="font-semibold text-sm">{sample.title}</h4>
                  </div>
                  <AspectRatio ratio={9/16.575} className="bg-gradient-to-b from-gray-900 to-black rounded-[3rem] p-1 shadow-2xl">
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
                            <span className="text-white text-xs font-bold">CO</span>
                          </div>
                          <div>
                            <div className="font-semibold text-sm">[Company Name]</div>
                            <div className="text-xs text-gray-500">+1 (555) 123-4567</div>
                          </div>
                        </div>
                        
                        {/* Message Content */}
                        <div className="flex-1 flex flex-col justify-start">
                          {/* Opt-in Confirmation Message */}
                          <div className="bg-gray-100 rounded-2xl rounded-bl-md p-3 mb-2 max-w-[85%]">
                            <p className="text-sm text-gray-900 leading-relaxed">You have opted in to receive messages from [Company Name] for enhanced customer service interaction. Message and data rates may apply. Reply STOP to unsubscribe.</p>
                          </div>
                          <div className="text-xs text-gray-400 mb-3">Delivered</div>
                          
                          {/* Main Sample Message */}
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
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </CardContent>
    </Card>
  );
};

export default MessageSamplesCarousel;
