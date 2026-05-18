"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="mediumLargeSizeLargeTitles"
        background="blurBottom"
        cardStyle="gradient-radial"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="StreamX IPTV"
    />
  </div>

  <div id="home" data-section="home">
      <HeroLogo
      logoText="StreamX IPTV"
      description="Unlock thousands of premium channels, live sports, and movies. Crystal clear quality, no buffering, and ultimate reliability."
      buttons={[
        {
          text: "Get Started",
          href: "#pricing",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-watching-streaming-service-his-laptop_23-2149047354.jpg?_wi=1"
      imageAlt="StreamX IPTV Interface"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "The Future of Home Entertainment",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/optical-fiber-background_23-2149301530.jpg",
          alt: "Tech Infrastructure",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Ultra HD Streaming",
          description: "Crisp 4K resolution on every channel.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/tablet-movie-elements_23-2147775699.jpg?_wi=1",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/music-video-player-multimedia-concept_53876-122532.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/man-watching-streaming-service-his-laptop_23-2149047354.jpg?_wi=2",
          imageAlt: "tablet streaming ui",
        },
        {
          title: "Global Coverage",
          description: "Access channels from over 150 countries.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/black-young-person-browses-laptop-phone-green-screen_482257-126387.jpg?_wi=1",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/back-view-man-holding-smartphone_23-2150167326.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/optical-fiber-background_23-2149301530.jpg?_wi=1",
          imageAlt: "tablet streaming ui",
        },
        {
          title: "24/7 Reliability",
          description: "Stable servers with 99.9% uptime guaranteed.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/man-watching-streaming-service-his-phone_23-2149047424.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/closeup-couple-holding-digital-tablet-with-green-screen-watching-webinar-talking_482257-40867.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/crop-male-using-laptop-drawing-tablet_23-2147826878.jpg?_wi=1",
          imageAlt: "tablet streaming ui",
        },
      ]}
      showStepNumbers={false}
      title="Why Choose Our Service"
      description="Unmatched performance for your viewing experience."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "15K+",
          title: "Channels Available",
          items: [
            "Live Sports",
            "Entertainment",
            "News",
          ],
        },
        {
          id: "m2",
          value: "99.9%",
          title: "Server Uptime",
          items: [
            "Always Online",
            "Zero Lag",
            "High Speed",
          ],
        },
        {
          id: "m3",
          value: "24/7",
          title: "Support Availability",
          items: [
            "Instant Help",
            "Expert Team",
            "Live Chat",
          ],
        },
      ]}
      title="Unmatched Performance"
      description="Our network serves thousands of satisfied users globally."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          tag: "Monthly",
          price: "$15",
          period: "/mo",
          description: "Perfect for testing our service quality.",
          button: {
            text: "Select Monthly",
          },
          featuresTitle: "Included Features",
          features: [
            "Full HD Channels",
            "Sports Included",
            "2 Devices",
          ],
        },
        {
          id: "p2",
          tag: "Yearly",
          price: "$99",
          period: "/yr",
          description: "Best value for long-term viewers.",
          button: {
            text: "Select Yearly",
          },
          featuresTitle: "Included Features",
          features: [
            "4K Ultra HD",
            "Sports & PPV",
            "5 Devices",
          ],
        },
      ]}
      title="Flexible Subscription Plans"
      description="Choose the duration that fits your needs."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "John Doe",
          handle: "@johndoe",
          testimonial: "The best IPTV I have ever used. Zero buffering!",
          imageSrc: "http://img.b2bpic.net/free-photo/digital-nomad-working-remotly-their-project_23-2149241820.jpg",
          imageAlt: "Digital nomad working remotly on their project",
        },
        {
          id: "t2",
          name: "Sarah Smith",
          handle: "@sarah_s",
          testimonial: "Huge channel selection. I love the sports options.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-watching-streaming-service-his-laptop_23-2149047354.jpg?_wi=3",
          imageAlt: "Digital nomad working remotly on their project",
        },
        {
          id: "t3",
          name: "Mike Ross",
          handle: "@mike_r",
          testimonial: "Reliable and great customer service.",
          imageSrc: "http://img.b2bpic.net/free-photo/optical-fiber-background_23-2149301530.jpg?_wi=2",
          imageAlt: "Digital nomad working remotly on their project",
        },
        {
          id: "t4",
          name: "Anna Lee",
          handle: "@annalee",
          testimonial: "Fast activation and excellent picture quality.",
          imageSrc: "http://img.b2bpic.net/free-photo/tablet-movie-elements_23-2147775699.jpg?_wi=2",
          imageAlt: "Digital nomad working remotly on their project",
        },
        {
          id: "t5",
          name: "David Brown",
          handle: "@dbrown",
          testimonial: "Perfect for watching live football games.",
          imageSrc: "http://img.b2bpic.net/free-photo/black-young-person-browses-laptop-phone-green-screen_482257-126387.jpg?_wi=2",
          imageAlt: "Digital nomad working remotly on their project",
        },
      ]}
      title="Loved by Our Users"
      description="See why thousands trust StreamX."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Is it easy to setup?",
          content: "Yes, we provide step-by-step guides for all devices.",
        },
        {
          id: "q2",
          title: "Do you offer a trial?",
          content: "Yes, we have 24h trials available upon request.",
        },
        {
          id: "q3",
          title: "What devices work?",
          content: "Works on Smart TV, Firestick, Android, and PC.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/crop-male-using-laptop-drawing-tablet_23-2147826878.jpg?_wi=2"
      mediaAnimation="slide-up"
      title="Common Questions"
      description="Find quick answers to your queries."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Contact Us"
      title="Ready to Start Streaming?"
      description="Get in touch with us to activate your service instantly."
      buttons={[
        {
          text: "Contact Support",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="StreamX"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
