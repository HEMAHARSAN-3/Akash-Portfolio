import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "emailjs-com"; // Import emailjs
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters").max(1000, "Message is too long"),
});

type FormData = z.infer<typeof formSchema>;

export const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "" }
  });
  const onSubmit = async (data: FormData) => {
    try {
      await emailjs.send(
        "service_4rlztrs",
        "template_hozas3j",
        {
          from_name: data.name,
          from_email: data.email,
          message: data.message,
        },
        "Qq9-Xaydt9LVxGFz2"
      );
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        form.reset();
      }, 3000);
    } catch (error) {
      console.error("Failed to send email:", error);
      alert("Failed to send message. Please try again later.");
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "akashsrv55@gmail.com",
      href: "mailto:akashsrv55@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "9489416939",
      href: "tel:9489416939",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Udumalpet, Tamil Nadu, India",
      href: null,
    },
  ];

  return (
    <section id="contact" className="bg-[#121212] pt-12 pb-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-['Playfair Display',serif] text-5xl md:text-6xl font-serif font-bold text-white mb-4">
              Let's Work Together
            </h2>
            <p className="text-xl text-gray-300">
              Have a project in mind? Let's discuss how I can help.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-8 items-start">
            {/* Contact Info Left Side */}
            <div className="flex flex-col gap-6 w-full">
              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <div
                    key={info.label}
                    className="flex items-center bg-[#181818] border border-[#292929] rounded-2xl px-6 py-5"
                  >
                    <span className="flex items-center justify-center w-12 h-12 rounded-full bg-[#101e12] mr-4">
                      <Icon className="w-6 h-6 text-lime-400" />
                    </span>
                    <div>
                      <div className="text-white font-bold text-lg mb-1">{info.label}</div>
                      {info.href ? (
                        <a href={info.href} className="text-white text-base hover:text-lime-400 transition font-normal">
                          {info.value}
                        </a>
                      ) : (
                        <span className="text-white text-base font-normal">{info.value}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            {/* Form Right Side */}
            <Card className="bg-[#181818] border border-[#292929] rounded-2xl shadow-none w-full">
              <CardContent className="p-8">
                {isSubmitted ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <div className="w-14 h-14 rounded-full bg-[#b6f9a9]/15 flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-8 h-8 text-lime-400" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-white">Message Sent!</h3>
                    <p className="text-gray-300 text-center">
                      Thank you for reaching out. I'll get back to you shortly.
                    </p>
                  </div>
                ) : (
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white text-base">Full Name *</FormLabel>
                            <FormControl>
                              <Input className="bg-[#121212] text-white border-[#292929] focus:border-lime-400" placeholder="Akash" {...field} autoComplete="name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white text-base">Email *</FormLabel>
                            <FormControl>
                              <Input className="bg-[#121212] text-white border-[#292929] focus:border-lime-400" placeholder="akash@example.com" type="email" {...field} autoComplete="email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white text-base">Message *</FormLabel>
                            <FormControl>
                              <Textarea className="bg-[#121212] text-white border-[#292929] focus:border-lime-400 min-h-[120px] resize-none" placeholder="Tell me about your project..." {...field} autoComplete="off" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button
                        type="submit"
                        className="w-full bg-[#98FB98] hover:bg-[#C8FBC8] text-[#121212] text-lg font-bold tracking-wide py-3 rounded-lg transition"
                        disabled={form.formState.isSubmitting}
                      >
                        {form.formState.isSubmitting ? (
                          "Sending..."
                        ) : (
                          <>
                            Send Message
                            <Send className="ml-2 w-4 h-4" />
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
