import React from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Youtube, Instagram, Linkedin, Sparkles, Send } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const FOUNDER = {
  name: 'Alfeco Founder',
  role: 'Founder & Chairman',
  bio: 'Participating in development is very easy through the Alfeco Foundation. Help us identify a worthy cause of any kind that has a significant impact on development and growth! These projects must be passionate to you and be driven by you for us to consider partnering in any meaningful manner.',
  img: 'https://images.unsplash.com/photo-1691275444617-e39b66beff40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBBZnJpY2FuJTIwYnVzaW5lc3NtYW4lMjBoZWFkc2hvdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjA4ODEzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
};

const TEAM_MEMBERS = [
  {
    name: 'Team Member 1',
    img: 'https://images.unsplash.com/photo-1739300293504-234817eead52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBBZnJpY2FuJTIwYnVzaW5lc3N3b21hbiUyMHBvcnRyYWl0JTIwY29ycG9yYXRlfGVufDF8fHx8MTc3MjA4ODEzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    name: 'Team Member 2',
    img: 'https://images.unsplash.com/photo-1608009139974-b77b4d1b6933?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTb3V0aCUyMEFmcmljYW4lMjBtYWxlJTIwZXhlY3V0aXZlJTIwcG9ydHJhaXQlMjBzdWl0fGVufDF8fHx8MTc3MjA4ODEzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    name: 'Team Member 3',
    img: 'https://images.unsplash.com/photo-1758599543120-4e462429a4d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMG9mZmljZSUyMGhlYWRzaG90JTIwY29ycG9yYXRlfGVufDF8fHx8MTc3MjA4ODEzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    name: 'Team Member 4',
    img: 'https://images.unsplash.com/photo-1550051414-003c9007794c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFsZSUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfHx8fDE3NzIwODgxMzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
];

export function Contact() {
  return (
    <div className="min-h-screen text-[#1A1A1A] font-sans">
      {/* Top Hero Section - Contact Us */}
      <div className="bg-[#EBF3F5] pt-24 pb-20 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-64 h-64 bg-[#48B2A9]/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-48 h-48 bg-[#E8AB36]/8 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <FadeIn direction="down">
            
            <h1 className="text-5xl md:text-7xl font-semibold text-[#1A1A1A] mb-6">
              Contact Us
            </h1>
            <p className="text-[#1A1A1A]/50 max-w-2xl mx-auto text-lg">
              Participating in development is very easy through the Alfeco Foundation. Help us identify a worthy cause of any kind that has a significant impact on development and growth!
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Team Members / Our Founder Section */}
      <div className="relative bg-[#EBF3F5] overflow-hidden">
        {/* Large greyscale background image */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src={FOUNDER.img}
            alt={FOUNDER.name}
            className="w-full h-full object-cover object-top grayscale opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#EBF3F5] via-[#EBF3F5]/70 to-[#EBF3F5]" />
        </div>

        
      </div>

      {/* Bottom Section - Get In Touch + Form */}
      <div className="bg-white py-20 px-6 md:px-12 relative overflow-hidden bg-[#ebf3f5]">
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#E8AB36]/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
          {/* Left - Get In Touch Info */}
          <FadeIn delay={0.1} direction="right">
            <div>
              <h2 className="text-3xl font-semibold text-[#1A1A1A] mb-4">Get In Touch</h2>
              <p className="text-[#1A1A1A]/50 mb-10 max-w-md text-[18px]">
                These projects must be passionate to you and be driven by you for us to consider partnering in any meaningful manner. Also remember no cause is too small or too big for Alfeco Foundation to consider partnering with you to bring about changes to people's lives!
              </p>

              {/* Contact Details */}
              <div className="space-y-6 mb-10">
                {[
                  { icon: MapPin, label: 'Address', value: '29 Autumn Street, Edenburg, Sandton, 2128' },
                  { icon: Phone, label: 'Phone Number', value: '011-9089440' },
                  { icon: Mail, label: 'E-Mail', value: 'info@alfecofoundation.com' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-[#E8AB36]/10 flex items-center justify-center shrink-0 group-hover:bg-[#E8AB36] transition-all duration-500">
                      <Icon className="w-5 h-5 text-[#E8AB36] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="font-extrabold text-[#1A1A1A]">{label}</p>
                      <p className="text-[#1A1A1A]/50">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Follow Us */}
              <div>
                <p className="font-extrabold text-[#1A1A1A] mb-3">Follow Us:</p>
                <div className="flex gap-3">
                  {[
                    { icon: Facebook, href: '#' },
                    { icon: Twitter, href: '#' },
                    { icon: Youtube, href: '#' },
                    { icon: Instagram, href: 'https://www.instagram.com' },
                  ].map(({ icon: Icon, href }, idx) => (
                    <a
                      key={idx}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-[#E8AB36]/10 flex items-center justify-center text-[#E8AB36] hover:bg-[#E8AB36] hover:text-white transition-all playful-btn"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right - Send a Message Form */}
          <FadeIn delay={0.2} direction="left">
            <div className="bg-[#EBF3F5] rounded-[40px] p-8 md:p-10 shadow-playful">
              <h2 className="text-3xl font-semibold text-[#1A1A1A] mb-8">
                Send a Message
              </h2>

              <form className="space-y-6">
                <div>
                  <input
                    type="text"
                    placeholder="Name"
                    className="w-full bg-white border-0 rounded-2xl focus:ring-2 focus:ring-[#E8AB36] outline-none py-4 px-5 text-[#1A1A1A] placeholder:text-gray-400 transition-all shadow-sm"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="E-mail address"
                    className="w-full bg-white border-0 rounded-2xl focus:ring-2 focus:ring-[#E8AB36] outline-none py-4 px-5 text-[#1A1A1A] placeholder:text-gray-400 transition-all shadow-sm"
                  />
                </div>
                <div>
                  <textarea
                    rows={4}
                    placeholder="Message"
                    className="w-full bg-white border-0 rounded-2xl focus:ring-2 focus:ring-[#E8AB36] outline-none py-4 px-5 text-[#1A1A1A] placeholder:text-gray-400 transition-all resize-none shadow-sm"
                  ></textarea>
                </div>

                <p className="text-xs text-gray-400">
                  By Submitting, you agree to the processing of the personal data by Alfeco Foundation as described in the{' '}
                  <a href="#" className="underline hover:text-[#E8AB36] transition-colors">Privacy Statement</a>.
                </p>

                <button
                  type="submit"
                  className="playful-btn inline-flex items-center gap-2 bg-[#E8AB36] text-white font-bold py-4 px-10 rounded-full uppercase tracking-widest hover:shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  Submit
                </button>
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}