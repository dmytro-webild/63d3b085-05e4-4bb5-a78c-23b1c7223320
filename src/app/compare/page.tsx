"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import FeatureCardTwentySeven from "@/components/sections/feature/FeatureCardTwentySeven";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import {
  Sparkles,
  Zap,
  Fire,
} from "lucide-react";

export default function ComparePage() {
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
      {/* Navigation */}
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="Flash"
          navItems={[
            { name: "Home", id: "/" },
            { name: "Features", id: "#features" },
            { name: "Products", id: "#products" },
            { name: "About", id: "#about" },
            { name: "Contact", id: "#contact" },
          ]}
          bottomLeftText="Global Price Comparison"
          bottomRightText="hello@flash.tech"
        />
      </div>

      {/* Hero Section - Price Comparison Focus */}
      <div id="hero" data-section="hero">
        <HeroSplit
          title="Compare Prices Across Retailers"
          description="Find the best deals on thousands of products by comparing prices from multiple retailers in real-time. Get instant price alerts and save money on every purchase."
          tag="Smart Price Comparison"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "aurora" }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-multi-store-product-comparison-interfa-1773123364200-54691b3d.png?_wi=2"
          imageAlt="Flash multi-store price comparison interface"
          imagePosition="right"
          buttons={[
            { text: "Start Comparing Now", href: "#products" },
            { text: "Learn About Features", href: "#features" },
          ]}
          buttonAnimation="slide-up"
          mediaAnimation="slide-up"
        />
      </div>

      {/* Comparison Features Section */}
      <div id="features" data-section="features">
        <FeatureCardTwentySeven
          title="How Flash Works"
          description="Our advanced comparison engine helps you find the best prices instantly"
          tag="Comparison Power"
          tagIcon={Zap}
          tagAnimation="slide-up"
          features={[
            {
              id: "1",
              title: "Search & Analyze",
              description: "Search for any product and instantly see prices from multiple retailers with detailed comparisons.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-comprehensive-product-insights-dashboa-1773123366082-4d1340cc.png?_wi=2",
              imageAlt: "Product analysis interface",
            },
            {
              id: "2",
              title: "Real-Time Updates",
              description: "Get real-time price updates across all retailers. Our system tracks prices 24/7 to ensure you always see current rates.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-real-time-price-tracking-feature-inter-1773123365595-2e5d8a1c.png?_wi=2",
              imageAlt: "Real-time price tracking",
            },
            {
              id: "3",
              title: "Smart Filtering",
              description: "Filter by price range, ratings, shipping costs, and availability. Find exactly what you need at the price you want.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-detailed-product-research-and-analytic-1773123364779-958426e3.png?_wi=2",
              imageAlt: "Smart filtering dashboard",
            },
            {
              id: "4",
              title: "Price Alerts",
              description: "Set price alerts for your favorite products. Get notified instantly when prices drop or special deals appear.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/an-ai-powered-product-recommendation-eng-1773123364062-7e041efa.png?_wi=2",
              imageAlt: "Price alert notifications",
            },
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Explore All Features", href: "/" }]}
          buttonAnimation="slide-up"
        />
      </div>

      {/* Comparison Products Section */}
      <div id="products" data-section="products">
        <ProductCardFour
          title="Products to Compare"
          description="Popular items compared by thousands of users daily"
          tag="Ready to Compare"
          tagIcon={Fire}
          tagAnimation="slide-up"
          products={[
            {
              id: "1",
              name: "Foxtale Niacinamide Clarifying Serum",
              price: "₹1,299 - ₹1,699",
              variant: "Compare 4 Retailers",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-professional-product-photo-of-a-premiu-1773123363917-a1b2fcbc.png?_wi=2",
              imageAlt: "Foxtale Niacinamide Serum",
              isFavorited: false,
            },
            {
              id: "2",
              name: "Cetaphil Gentle Skin Cleanser",
              price: "₹299 - ₹450",
              variant: "Compare 5 Retailers",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-professional-product-shot-of-a-cetaphi-1773123362149-91a32a22.png?_wi=2",
              imageAlt: "Cetaphil Cleanser",
              isFavorited: false,
            },
            {
              id: "3",
              name: "Beauty Of Joseon Relief Sun Aqua-Fresh",
              price: "₹799 - ₹1,199",
              variant: "Compare 3 Retailers",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/a-product-photography-of-beauty-of-joseo-1773123364214-2e1d12c0.png?_wi=2",
              imageAlt: "Beauty Of Joseon Sunscreen",
              isFavorited: false,
            },
            {
              id: "4",
              name: "Premium Wireless Earbuds Pro",
              price: "₹1,999 - ₹3,499",
              variant: "Compare 6 Retailers",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/premium-wireless-earbuds-with-noise-canc-1773123362889-491eb201.png?_wi=2",
              imageAlt: "Premium Wireless Earbuds",
              isFavorited: false,
            },
            {
              id: "5",
              name: "Professional Running Shoes Ultra",
              price: "₹3,299 - ₹5,999",
              variant: "Compare 4 Retailers",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AijaYo9yjNnm6nAW2ARJpxKGig/professional-running-shoes-displayed-on--1773123362605-42b4f896.png?_wi=2",
              imageAlt: "Professional Running Shoes",
              isFavorited: false,
            },
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
          buttons={[{ text: "Start Your Comparison", href: "/" }]}
          buttonAnimation="slide-up"
        />
      </div>

      {/* Footer */}
      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Flash"
          columns={[
            {
              title: "Product",
              items: [
                { label: "Features", href: "#features" },
                { label: "Compare Prices", href: "/compare" },
                { label: "Top Products", href: "#products" },
                { label: "Get the App", href: "#" },
              ],
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "/" },
                { label: "Newsroom", href: "#" },
                { label: "Careers", href: "#" },
                { label: "Blog", href: "#" },
              ],
            },
            {
              title: "Support",
              items: [
                { label: "Contact Us", href: "#" },
                { label: "Help Center", href: "#" },
                { label: "Privacy Policy", href: "#" },
                { label: "Terms & Conditions", href: "#" },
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
          ]}
          copyrightText="© 2025 Flash. All rights reserved. Flashmonk Pvt Ltd, Bangalore"
        />
      </div>
    </ThemeProvider>
  );
}