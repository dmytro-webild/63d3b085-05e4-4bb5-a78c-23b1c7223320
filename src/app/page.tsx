"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import TestimonialAboutCard from "@/components/sections/about/TestimonialAboutCard";
import FeatureCardTwentySeven from "@/components/sections/feature/FeatureCardTwentySeven";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import TestimonialCardSixteen from "@/components/sections/testimonial/TestimonialCardSixteen";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import { Sparkles, TrendingUp, BarChart3, Zap, Fire, Package, Lightbulb, Users, Star, Mail } from "lucide-react";

export default function HomePage() {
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

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Your AI Shopping Assistant"
          description="Analyze thousands of products across multiple retailers to find the best prices and deals. Make smarter purchase decisions with real-time price tracking and comprehensive product insights."
          tag="AI-Powered Comparison"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "aurora" }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-modern-ai-powered-shopping-comparison--1773123364027-804d3c84.png?_wi=1"
          imageAlt="Flash AI shopping comparison dashboard"
          imagePosition="right"
          buttons={[
            { text: "Start Comparing", href: "#compare" },
            { text: "Learn More", href: "#features" },
          ]}
          buttonAnimation="slide-up"
          mediaAnimation="slide-up"
        />
      </div>

      <div id="product-analysis" data-section="product-analysis">
        <TestimonialAboutCard
          tag="Our Strength"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          title="We analyze thousands of products so you don't have to"
          description="Smart Research"
          subdescription="Comprehensive Product Intelligence"
          icon={BarChart3}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-detailed-product-research-and-analytic-1773123364779-958426e3.png?_wi=1"
          imageAlt="Product analysis and research dashboard"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentySeven
          title="Powerful Features"
          description="Everything you need to compare products and find the best deals"
          tag="Why Choose Flash"
          tagIcon={Zap}
          tagAnimation="slide-up"
          features={[
            {
              id: "1",
              title: "Real-Time Price Tracking",
              description: "Monitor price changes across retailers in real-time. Get instant alerts when prices drop on your favorite products.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-real-time-price-tracking-feature-inter-1773123365595-2e5d8a1c.png?_wi=1",
              imageAlt: "Real-time price tracking interface",
            },
            {
              id: "2",
              title: "Multi-Store Comparison",
              description: "Compare products from multiple retailers simultaneously. Find the best deal without visiting multiple websites.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-multi-store-product-comparison-interfa-1773123364200-54691b3d.png?_wi=1",
              imageAlt: "Multi-store price comparison",
            },
            {
              id: "3",
              title: "Detailed Product Insights",
              description: "Access comprehensive product analysis including specifications, reviews, and availability across different platforms.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-comprehensive-product-insights-dashboa-1773123366082-4d1340cc.png?_wi=1",
              imageAlt: "Detailed product information dashboard",
            },
            {
              id: "4",
              title: "Smart Recommendations",
              description: "Get AI-powered product recommendations based on your search history and preferences. Discover similar products at better prices.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/an-ai-powered-product-recommendation-eng-1773123364062-7e041efa.png?_wi=1",
              imageAlt: "AI-powered product recommendations",
            },
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Explore Features", href: "#compare" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          title="Top Researched Products"
          description="Most searched products by our users across all categories"
          tag="Trending Now"
          tagIcon={Fire}
          tagAnimation="slide-up"
          products={[
            {
              id: "1",
              name: "Foxtale Niacinamide Clarifying Serum",
              price: "₹1,499",
              variant: "Premium Skincare",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-professional-product-photo-of-a-premiu-1773123363917-a1b2fcbc.png?_wi=1",
              imageAlt: "Foxtale Niacinamide Serum",
              isFavorited: false,
            },
            {
              id: "2",
              name: "Cetaphil Gentle Skin Cleanser",
              price: "₹380",
              variant: "Face Care",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-professional-product-shot-of-a-cetaphi-1773123362149-91a32a22.png?_wi=1",
              imageAlt: "Cetaphil Cleanser",
              isFavorited: false,
            },
            {
              id: "3",
              name: "Beauty Of Joseon Relief Sun Aqua-Fresh Rice B5",
              price: "₹999",
              variant: "Sunscreen SPF50",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-product-photography-of-beauty-of-joseo-1773123364214-2e1d12c0.png?_wi=1",
              imageAlt: "Beauty Of Joseon Sunscreen",
              isFavorited: false,
            },
            {
              id: "4",
              name: "Premium Wireless Earbuds",
              price: "₹2,499",
              variant: "Noise Cancelling",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/premium-wireless-earbuds-with-noise-canc-1773123362889-491eb201.png?_wi=1",
              imageAlt: "Premium Wireless Earbuds",
              isFavorited: false,
            },
            {
              id: "5",
              name: "Professional Running Shoes",
              price: "₹3,999",
              variant: "Sport Performance",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/professional-running-shoes-displayed-on--1773123362605-42b4f896.png?_wi=1",
              imageAlt: "Professional Running Shoes",
              isFavorited: false,
            },
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
          buttons={[{ text: "View All Products", href: "#compare" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardOne
          title="Our Impact"
          description="Trusted by millions for smart shopping decisions"
          tag="By The Numbers"
          tagIcon={BarChart3}
          tagAnimation="slide-up"
          metrics={[
            {
              id: "1",
              value: "4",
              title: "Million+",
              description: "Products researched across retailers",
              icon: Package,
            },
            {
              id: "2",
              value: "12",
              title: "Million+",
              description: "Insights generated for users",
              icon: Lightbulb,
            },
            {
              id: "3",
              value: "50",
              title: "Thousand+",
              description: "Daily active users",
              icon: Users,
            },
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSixteen
          title="What Our Users Say"
          description="Join thousands of satisfied customers who save time and money with Flash"
          tag="Customer Testimonials"
          tagIcon={Star}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Priya Sharma",
              role: "Regular Shopper",
              company: "Delhi",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-professional-portrait-photo-of-an-indi-1773123361720-56a521e9.png",
            },
            {
              id: "2",
              name: "Rajesh Kumar",
              role: "Budget Conscious",
              company: "Mumbai",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-professional-portrait-photo-of-an-indi-1773123361975-e35a36c2.png",
            },
            {
              id: "3",
              name: "Anjali Patel",
              role: "Fashion Enthusiast",
              company: "Bangalore",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-professional-portrait-photo-of-an-indi-1773123362788-f609057c.png",
            },
            {
              id: "4",
              name: "Vikram Singh",
              role: "Tech Savvy",
              company: "Pune",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-professional-portrait-photo-of-an-indi-1773123361960-b6fd6d7f.png",
            },
          ]}
          kpiItems={[
            { value: "95%", label: "User Satisfaction Rate" },
            { value: "₹500+", label: "Average Savings Per Month" },
            { value: "2M+", label: "Active Monthly Users" },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Read More Reviews", href: "#compare" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="contact-cta" data-section="contact-cta">
        <ContactCTA
          tag="Get Started Today"
          tagIcon={Mail}
          tagAnimation="slide-up"
          title="Ready to Save Money on Your Shopping?"
          description="Join millions of users who compare prices and find better deals. Start your smart shopping journey with Flash today."
          background={{ variant: "plain" }}
          buttons={[
            { text: "Start Comparing Now", href: "#compare" },
            { text: "Contact Us", href: "/contact" },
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