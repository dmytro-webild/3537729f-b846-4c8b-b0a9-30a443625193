"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Award, Coffee, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="small"
        sizing="mediumLargeSizeMediumTitles"
        background="none"
        cardStyle="glass-depth"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "products",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Test Coffee"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="Test Coffee"
      description="Your daily neighborhood sanctuary for handcrafted coffee, baked goods, and warm conversations. Crafted with passion, served with love."
      buttons={[
        {
          text: "View Our Menu",
          href: "#products",
        },
        {
          text: "Visit Us",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/coffee-cup_74190-96.jpg"
      imageAlt="Cozy coffee shop interior"
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Our Craft"
      metrics={[
        {
          icon: Coffee,
          label: "Beans Roasted Weekly",
          value: "200kg",
        },
        {
          icon: Users,
          label: "Daily Happy Guests",
          value: "500+",
        },
        {
          icon: Award,
          label: "Awards Won",
          value: "12",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Ethically Sourced",
          subtitle: "Direct-trade coffee beans",
          category: "Sustainability",
          value: "100%",
        },
        {
          id: "f2",
          title: "Expert Roasting",
          subtitle: "Small-batch perfection",
          category: "Quality",
          value: "Daily",
        },
        {
          id: "f3",
          title: "Community Focus",
          subtitle: "Local gathering spot",
          category: "Environment",
          value: "Warm",
        },
      ]}
      title="Why Test Coffee?"
      description="We take quality seriously, from farm to cup."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Cappuccino",
          price: "$4.50",
          imageSrc: "http://img.b2bpic.net/free-photo/cup-creamy-coffee-cutlery_250224-109.jpg",
        },
        {
          id: "p2",
          name: "Espresso",
          price: "$3.00",
          imageSrc: "http://img.b2bpic.net/free-photo/man-white-shirt-drinks-coffee-outdoors-summer_72229-136.jpg",
        },
        {
          id: "p3",
          name: "Iced Latte",
          price: "$5.00",
          imageSrc: "http://img.b2bpic.net/free-photo/refreshing-iced-coffee-glass-with-condensation-ice_84443-83820.jpg",
        },
        {
          id: "p4",
          name: "Flat White",
          price: "$4.50",
          imageSrc: "http://img.b2bpic.net/free-photo/aerial-view-latte-art_53876-146543.jpg",
        },
        {
          id: "p5",
          name: "Americano",
          price: "$3.50",
          imageSrc: "http://img.b2bpic.net/free-photo/americano-with-white-cup-saucer_140725-31966.jpg",
        },
        {
          id: "p6",
          name: "Mocha",
          price: "$5.25",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hot-drink-with-cream_23-2148349597.jpg",
        },
      ]}
      title="Our Menu"
      description="Handcrafted drinks made by master baristas."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-redhead-female-sunglasses-drinks-coffee-cafe-street_613910-1400.jpg",
        },
        {
          id: "t2",
          name: "Michael C.",
          imageSrc: "http://img.b2bpic.net/free-photo/image-pretty-woman-holding-workbooks-cafe_197531-33561.jpg",
        },
        {
          id: "t3",
          name: "Emily R.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-man-restaurant_23-2148395456.jpg",
        },
        {
          id: "t4",
          name: "David K.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-putting-coffee-pot-bar-with-customer_23-2148366624.jpg",
        },
        {
          id: "t5",
          name: "Lisa M.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-bearded-man-with-laptop-cafe_171337-18082.jpg",
        },
      ]}
      cardTitle="Loved by locals"
      cardTag="Reviews"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do you offer plant-based milk?",
          content: "Yes, we offer almond, oat, and soy milk alternatives.",
        },
        {
          id: "q2",
          title: "Can I work from your cafe?",
          content: "We have dedicated quiet zones with free Wi-Fi.",
        },
        {
          id: "q3",
          title: "Do you host events?",
          content: "Absolutely! Reach out to us for private bookings.",
        },
      ]}
      sideTitle="Common Questions"
      sideDescription="Everything you need to know about our cafe."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      title="Coffee Insights"
      description="Learn about the art of coffee."
      blogs={[
        {
          id: "b1",
          category: "Brewing",
          title: "The Perfect Pour Over",
          excerpt: "How to brew at home.",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-shop-employee-making-coffee_23-2148366547.jpg",
          authorName: "Admin",
          authorAvatar: "http://img.b2bpic.net/free-photo/front-view-man-making-coffee_23-2150354566.jpg",
          date: "Oct 12, 2023",
        },
        {
          id: "b2",
          category: "Art",
          title: "Mastering Latte Art",
          excerpt: "Tips for the perfect foam.",
          imageSrc: "http://img.b2bpic.net/free-photo/texture-breakfast-art-caffeine-wooden_1150-1577.jpg",
          authorName: "Admin",
          authorAvatar: "http://img.b2bpic.net/free-photo/glass-coffee-table_53876-63395.jpg",
          date: "Oct 10, 2023",
        },
        {
          id: "b3",
          category: "Beans",
          title: "Selecting Your Beans",
          excerpt: "How to choose a roast.",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-beans-with-frame-gray-background_114579-77309.jpg",
          authorName: "Admin",
          authorAvatar: "http://img.b2bpic.net/free-photo/raw-brown-small-mocha-textile_1172-345.jpg",
          date: "Oct 8, 2023",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Visit Us"
      title="Stop by for a coffee today!"
      description="We are open daily from 7 AM - 6 PM at the corner of 5th and Main."
      buttons={[
        {
          text: "Get Directions",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Test Coffee"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "© 2024 Test Coffee",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
