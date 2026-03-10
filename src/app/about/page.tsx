"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import TestimonialAboutCard from "@/components/sections/about/TestimonialAboutCard";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import { TrendingUp, BarChart3, Package, Lightbulb, Users, Mail } from "lucide-react";

export default function AboutPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Features", id: "#features" },
    { name: "Products", id: "#products" },
    { name: "About", id: "/about" },
    { name: "Contact", id: "/contact" },
  ];

  const footerColumns = [
    {
      title: "Product",
      items: [
        { label: "Features", href: "#features" },
        { label: "Compare Prices", href: "#compare" },
        { label: "Top Products", href: "#products" },
        { label: "Get the App", href: "#app" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About Us", href: "/about" },
        { label: "Newsroom", href: "#newsroom" },
        { label: "Careers", href: "#careers" },
        { label: "Blog", href: "#blog" },
      ],
    },
    {
      title: "Support",
      items: [
        { label: "Contact Us", href: "/contact" },
        { label: "Help Center", href: "#help" },
        { label: "Privacy Policy", href: "#privacy" },
        { label: "Terms & Conditions", href: "#terms" },
      ],
    },
    {
      title: "Connect",
      items: [
        { label: "Email", href: "mailto:hello@flash.tech" },
        { label: "Twitter", href: "https://twitter.com" },
        { label: "LinkedIn", href: "https://linkedin.com" },
        { label: "Instagram", href: "https://instagram.com" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="mediumLarge"
      sizing="mediumLargeSizeMediumTitles"
      background="aurora"
      cardStyle="solid"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={navItems}
          brandName="Flash"
          bottomLeftText="Global Price Comparison"
          bottomRightText="hello@flash.tech"
        />
      </div>

      <div id="about-story" data-section="about-story">
        <TestimonialAboutCard
          tag="Our Mission"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          title="Empowering smarter shopping decisions for everyone across the globe"
          description="At Flash"
          subdescription="We believe in transparency and smart choices"
          icon={BarChart3}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-detailed-product-research-and-analytic-1773123364779-958426e3.png?_wi=3"
          imageAlt="Our mission and vision for smart shopping"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="about-impact" data-section="about-impact">
        <MetricCardOne
          title="Flash by Numbers"
          description="Our journey of building trust and delivering value to millions of shoppers"
          tag="Growth & Impact"
          tagIcon={Package}
          tagAnimation="slide-up"
          metrics={[
            {
              id: "1",
              value: "4",
              title: "Million+",
              description: "Products analyzed and researched",
              icon: Package,
            },
            {
              id: "2",
              value: "12",
              title: "Million+",
              description: "User insights generated monthly",
              icon: Lightbulb,
            },
            {
              id: "3",
              value: "50",
              title: "Thousand+",
              description: "Daily active users and growing",
              icon: Users,
            },
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="about-cta" data-section="about-cta">
        <ContactCTA
          tag="Join Our Community"
          tagIcon={Mail}
          tagAnimation="slide-up"
          title="Ready to Be Part of the Flash Movement?"
          description="Become a smart shopper today. Experience the difference when you have all the information you need to make the best purchasing decisions."
          background={{ variant: "plain" }}
          buttons={[
            { text: "Start Shopping Smart", href: "#compare" },
            { text: "Get in Touch", href: "/contact" },
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Flash"
          columns={footerColumns}
          copyrightText="© 2025 Flash. All rights reserved. Flashmonk Pvt Ltd, Bangalore"
        />
      </div>
    </ThemeProvider>
  );
}