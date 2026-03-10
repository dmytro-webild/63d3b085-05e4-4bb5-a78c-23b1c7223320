"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import { Mail, Send, Phone } from "lucide-react";

export default function ContactPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Features", id: "#features" },
    { name: "Products", id: "#products" },
    { name: "About", id: "/about" },
    { name: "Contact", id: "/contact" },
  ];

  const footerColumns = [
    {
      title: "Product",      items: [
        { label: "Features", href: "#features" },
        { label: "Compare Prices", href: "#compare" },
        { label: "Top Products", href: "#products" },
        { label: "Get the App", href: "#app" },
      ],
    },
    {
      title: "Company",      items: [
        { label: "About Us", href: "/about" },
        { label: "Newsroom", href: "#newsroom" },
        { label: "Careers", href: "#careers" },
        { label: "Blog", href: "#blog" },
      ],
    },
    {
      title: "Support",      items: [
        { label: "Contact Us", href: "/contact" },
        { label: "Help Center", href: "#help" },
        { label: "Privacy Policy", href: "#privacy" },
        { label: "Terms & Conditions", href: "#terms" },
      ],
    },
    {
      title: "Connect",      items: [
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
      background="circleGradient"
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

      <div id="contact-hero" data-section="contact-hero">
        <HeroSplit
          title="Get in Touch With Flash"
          description="Have questions about our price comparison platform? Our support team is here to help. Reach out to us and we'll respond within 24 hours."
          tag="Contact Support"
          tagIcon={Send}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-modern-ai-powered-shopping-comparison--1773123364027-804d3c84.png?_wi=2"
          imageAlt="Contact Flash support team"
          imagePosition="right"
          buttons={[
            { text: "Send Email", href: "mailto:hello@flash.tech" },
            { text: "Back to Home", href: "/" },
          ]}
          buttonAnimation="slide-up"
          mediaAnimation="slide-up"
        />
      </div>

      <div id="contact-form" data-section="contact-form">
        <ContactCTA
          tag="We're Ready to Help"
          tagIcon={Mail}
          tagAnimation="slide-up"
          title="Contact Flash Support Team"
          description="Whether you have feedback, feature requests, or need technical support, we'd love to hear from you. Email us at hello@flash.tech or use the contact form below. Our team typically responds within 24 hours during business days."
          background={{ variant: "plain" }}
          buttons={[
            { text: "Send Message", href: "mailto:hello@flash.tech" },
            { text: "Call Support", href: "tel:+919876543210" },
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