"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import ProductCardSeven from '@/components/sections/product/ProductCardSeven';
import BannerGridAbout from '@/components/sections/about/BannerGridAbout';
import TeamCardSeven from '@/components/sections/team/TeamCardSeven';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBase from '@/components/sections/footer/FooterBase';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="small"
      sizing="large"
      background="grid"
      cardStyle="inset"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="solid"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="The Brew Haven"
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460341208-dxg47spl.jpg"
          logoAlt="The Brew Haven Logo"
          navItems={[
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "reviews" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Visit Us", href: "contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCarouselLogo
          logoText="THE BREW HAVEN"
          description="Discover premium specialty coffee crafted with passion. From single-origin espresso to creative cold brews."
          buttons={[
            { text: "Explore Menu", href: "menu" },
            { text: "Reserve Table", href: "contact" }
          ]}
          slides={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460342800-a7f5m7hu.jpg",
              imageAlt: "Cozy coffee shop interior"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460344134-ynxkwte0.jpg",
              imageAlt: "Artistic latte presentation"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460346169-2jw5995i.jpg",
              imageAlt: "Premium roasted coffee beans"
            }
          ]}
          autoplayDelay={5000}
          showDimOverlay={true}
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardSeven
          title="Featured Drinks"
          description="Our signature coffee creations made with carefully sourced beans and premium ingredients"
          products={[
            {
              id: "1",
              name: "Single Origin Espresso",
              price: "$4.50",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460347514-q5b8tdfu.jpg",
              imageAlt: "Single Origin Espresso"
            },
            {
              id: "2",
              name: "Signature Cappuccino",
              price: "$5.75",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460348932-4dag990v.jpg",
              imageAlt: "Signature Cappuccino"
            },
            {
              id: "3",
              name: "Fresh Pastry Pairing",
              price: "$6.25",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460350206-n9pqwxqj.jpg",
              imageAlt: "Fresh Pastry Pairing"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          containerStyle="card"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="about" data-section="about">
        <BannerGridAbout
          bannerMedia={{
            title: "Roasting Coffee Since 2015",
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460351666-1e51140t.jpg",
            imageAlt: "Coffee origin and roasting"
          }}
          cards={[
            {
              title: "Single Origin",
              description: "We source beans directly from sustainable farms around the world, ensuring quality and fair trade practices."
            },
            {
              title: "Expert Roasting",
              description: "Our roasters bring out the unique character of each bean with precision timing and traditional techniques."
            },
            {
              title: "Community Focused",
              description: "We believe in building relationships with our neighbors and creating a warm gathering space for all."
            }
          ]}
          bottomMedia={{
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460353025-39yyl6oq.jpg",
            imageAlt: "Coffee shop interior"
          }}
          animationType="slide-up"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardSeven
          title="Loved by 5,000+ Coffee Enthusiasts"
          team={[
            {
              id: "1",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460354665-stogrq03.jpg",
              imageAlt: "Customer Sarah"
            },
            {
              id: "2",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460355870-6ipz3a8j.jpg",
              imageAlt: "Customer James"
            },
            {
              id: "3",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460357586-c921g3d1.jpg",
              imageAlt: "Customer Emma"
            },
            {
              id: "4",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460358940-avddipco.jpg",
              imageAlt: "Customer Michael"
            },
            {
              id: "5",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460354665-stogrq03.jpg",
              imageAlt: "Customer Lisa"
            }
          ]}
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="reviews" data-section="reviews">
        <TestimonialCardSix
          title="What Our Customers Say"
          description="Experience the warmth and quality that keeps people coming back"
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              handle: "Coffee Lover",
              testimonial: "The best espresso in the city. The baristas really know their craft and the atmosphere is perfect for working or meeting friends.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460354665-stogrq03.jpg",
              imageAlt: "Sarah Johnson"
            },
            {
              id: "2",
              name: "James Chen",
              handle: "Regular Customer",
              testimonial: "I come here every morning. The quality is consistent, the service is friendly, and the pastries are always fresh. Highly recommend!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460355870-6ipz3a8j.jpg",
              imageAlt: "James Chen"
            },
            {
              id: "3",
              name: "Emma Rodriguez",
              handle: "Pastry Enthusiast",
              testimonial: "Their seasonal drinks are incredible. I love how they pair their coffee perfectly with house-made pastries. Worth every visit.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460357586-c921g3d1.jpg",
              imageAlt: "Emma Rodriguez"
            },
            {
              id: "4",
              name: "Michael Park",
              handle: "Business Owner",
              testimonial: "Perfect spot for meetings. Great WiFi, quiet corners, and excellent coffee. The staff is always accommodating.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460358940-avddipco.jpg",
              imageAlt: "Michael Park"
            },
            {
              id: "5",
              name: "Lisa Thompson",
              handle: "Designer",
              testimonial: "The aesthetic of this place is Instagram-worthy, but what really shines is the quality. Every detail shows they care.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460354665-stogrq03.jpg",
              imageAlt: "Lisa Thompson"
            },
            {
              id: "6",
              name: "David Kim",
              handle: "Coffee Connoisseur",
              testimonial: "Finally found a place that takes single-origin beans seriously. The flavor profiles are distinct and memorable.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460355870-6ipz3a8j.jpg",
              imageAlt: "David Kim"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Find answers to common questions about our menu, hours, and services"
          faqs={[
            {
              id: "1",
              title: "What are your operating hours?",
              content: "We're open Monday through Friday from 6:00 AM to 8:00 PM, Saturday 7:00 AM to 9:00 PM, and Sunday 8:00 AM to 7:00 PM. We're closed on major holidays."
            },
            {
              id: "2",
              title: "Do you offer WiFi?",
              content: "Yes, we provide free high-speed WiFi for all our customers. Perfect for working or studying. Just ask our staff for the password."
            },
            {
              id: "3",
              title: "Can I order custom drinks?",
              content: "Absolutely! Our baristas love customizing drinks. Let them know your preferences and they'll create something perfect for you."
            },
            {
              id: "4",
              title: "Do you have vegetarian and vegan options?",
              content: "Yes, we offer plant-based milk alternatives including oat, almond, and coconut milk. Many of our pastries are also vegan-friendly."
            },
            {
              id: "5",
              title: "Can I make reservations?",
              content: "For large groups (8+ people), we recommend calling ahead at (555) 123-4567 to ensure we have adequate seating available."
            },
            {
              id: "6",
              title: "Do you offer wholesale or bulk orders?",
              content: "Yes! Contact us for corporate accounts and bulk coffee bean orders. We offer special pricing for offices and event catering."
            }
          ]}
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Visit Us Today"
          description="Have questions or want to reserve a table for a special event? We'd love to hear from you. Drop us a message and we'll get back to you shortly."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: false }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your visit or event plans...",
            rows: 5,
            required: true
          }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765460360151-fjpk8h2c.jpg"
          imageAlt="The Brew Haven storefront"
          mediaPosition="right"
          buttonText="Send Message"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="The Brew Haven"
          copyrightText="© 2025 The Brew Haven. All rights reserved."
          columns={[
            {
              title: "Hours",
              items: [
                { label: "Mon-Fri: 6:00 AM - 8:00 PM", href: "#" },
                { label: "Saturday: 7:00 AM - 9:00 PM", href: "#" },
                { label: "Sunday: 8:00 AM - 7:00 PM", href: "#" }
              ]
            },
            {
              title: "Connect",
              items: [
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Email", href: "mailto:hello@brewhaven.com" }
              ]
            },
            {
              title: "Location",
              items: [
                { label: "123 Coffee Street", href: "#" },
                { label: "(555) 123-4567", href: "tel:5551234567" },
                { label: "hello@brewhaven.com", href: "mailto:hello@brewhaven.com" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
