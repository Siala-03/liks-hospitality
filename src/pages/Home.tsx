import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Star, Globe, BookOpen, Briefcase } from 'lucide-react';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { Button } from '../components/ui/Button';
import { courses } from '../data/courses';
import { useSEO } from '../hooks/useSEO';

export function Home() {
  useSEO({
    title: 'LIKS Hospitality Academy — Master the Art of Exceptional Service | Kigali, Rwanda',
    description: 'LIKS Hospitality Academy in Kigali, Rwanda offers world-class training in restaurant operations, barista skills, mixology, food & beverage service, and hospitality leadership. 95% job placement rate.',
    canonicalPath: '/',
  });

  const featuredCourses = courses.slice(0, 3);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[88vh] md:h-[92vh] min-h-[600px] w-full overflow-hidden">
        {/* Image */}
        <img
          src="/mixology.jpg"
          alt="LIKS mixology and bartending training in action"
          className="absolute inset-0 w-full h-full object-cover object-left-top"
          fetchPriority="high"
        />

        {/* Gradient only at the bottom so the focal area stays clear */}
        <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-gradient-to-t from-brand-ink/85 to-transparent" />

        {/* Text pinned to bottom */}
        <div className="absolute bottom-0 left-0 right-0 w-full max-w-8xl mx-auto px-6 md:px-12 text-center text-brand-bg flex flex-col items-center pb-4 md:pb-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium leading-tight mb-3 md:mb-4 max-w-3xl"
          >
            The Art of{' '}
            <span className="italic font-serifAlt">Exceptional Service</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-body text-sm sm:text-base text-brand-bg/85 max-w-xl mb-5 md:mb-7 font-light leading-relaxed"
          >
            A premier academy dedicated to shaping the future leaders of the
            global luxury hospitality industry. Begin your journey toward
            uncompromising excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              href="/register"
              size="sm"
              className="bg-brand-bg text-brand-primary hover:bg-brand-accent"
            >
              Secure Your Place
            </Button>
            <Button
              href="/courses"
              variant="outline"
              size="sm"
              className="border-brand-bg text-brand-bg hover:bg-brand-bg hover:text-brand-primary"
            >
              Explore Courses
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Statistics / Proof Band */}
      <section className="bg-brand-primary py-10 md:py-16">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 text-center">
            {[
              { number: '3', label: 'Courses' },
              { number: '95%', label: 'Job Placement After Graduation' },
              { number: '450K', label: 'RWF for All 3 Courses' },
              { number: 'Instruction', label: 'in English' },
            ].map((stat, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.1} direction="up">
                <div className="text-brand-bg">
                  <span className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium block mb-1 md:mb-2">
                    {stat.number}
                  </span>
                  <span className="font-button text-xs md:text-sm tracking-widest uppercase text-brand-accent">
                    {stat.label}
                  </span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Dec / Jan Intake Announcement */}
      <section className="py-16 md:py-20 bg-brand-bg">
        <div className="max-w-8xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <AnimatedSection direction="right">
              <span className="font-button text-brand-secondary tracking-widest uppercase text-sm mb-4 block">
                Now Enrolling
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-brand-primary leading-tight mb-6">
                Dec / Jan Intake <br />
                <span className="italic font-serifAlt">Now Open</span>
              </h2>
              <p className="font-body text-brand-ink/80 text-lg leading-relaxed mb-8 max-w-xl">
                Join our practical, industry-focused training in Professional
                Barista, Bartending &amp; Mixology, and Customer Service
                Excellence. Places are limited — register today to secure
                your spot.
              </p>
              <Button href="/register" className="inline-flex items-center gap-2">
                Register Today <ArrowRight className="w-4 h-4" />
              </Button>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.2}>
              <Link to="/register" className="block max-w-md mx-auto lg:ml-auto rounded-3xl overflow-hidden shadow-soft-lg group">
                <img
                  src="/intake-dec-jan.jpeg"
                  alt="LIKS Hospitality Academy December / January intake now open — Professional Barista, Bartending & Mixology, Customer Service Excellence"
                  width={1169}
                  height={1280}
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Why Hospitality / Vision */}
      <section className="py-16 md:py-20 bg-brand-bg">
        <div className="max-w-8xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-soft-lg group">
                <img
                  src="/customer service in action.jpg"
                  alt="LIKS hospitality students demonstrating customer service excellence"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-brand-primary/10 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-0" />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.2}>
              <span className="font-button text-brand-secondary tracking-widest uppercase text-sm mb-4 block">
                Our Purpose
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-brand-primary mb-8 leading-tight">
                A New Standard of Luxury for <br />
                <span className="italic font-serifAlt">East Africa</span>
              </h2>
              <div className="space-y-6 font-body text-brand-ink/80 text-lg leading-relaxed">
                <p>
                  At LIKS Hospitality Academy, we believe that true hospitality
                  is an art form—a delicate, invisible choreography of
                  precision, warmth, and profound anticipation. It is the
                  ability to make every guest feel entirely seen and
                  effortlessly cared for.
                </p>
                <p>
                  Located in the vibrant heart of Kigali, our academy is built
                  to bridge the gap between raw passion and refined professional
                  mastery. We are creating an immersive environment where
                  aspiring professionals can internalize the exacting standards
                  of global luxury hospitality.
                </p>
                <p>
                  Whether your ambition lies in orchestrating a fine dining
                  room, crafting exceptional specialty coffee, or leading a
                  boutique hotel, our curriculum is meticulously crafted to
                  prepare you for the world stage.
                </p>
              </div>
              <div className="mt-10">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 font-button text-brand-primary font-medium hover:gap-4 transition-all group"
                >
                  Discover our philosophy{' '}
                  <ArrowRight
                    size={20}
                    className="text-brand-secondary group-hover:text-brand-primary transition-colors"
                  />
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Pull-Quote Section */}
      <section className="py-8 md:py-10 bg-brand-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 text-center">
          <AnimatedSection>
            <div className="w-16 h-[1px] bg-brand-secondary/50 mx-auto mb-6" />
            <blockquote className="font-serifAlt italic text-xl sm:text-2xl md:text-3xl text-brand-primary leading-relaxed mb-5">
              "Hospitality is almost impossible to teach. It's all about
              hiring the right people, creating the right environment, and
              letting them be themselves."
            </blockquote>
            <p className="font-button text-sm tracking-widest uppercase text-brand-secondary mb-6">
              — Danny Meyer
            </p>
            <div className="w-16 h-[1px] bg-brand-secondary/50 mx-auto" />
          </AnimatedSection>
        </div>
      </section>

      {/* Why Choose Us Features */}
      <section className="py-16 md:py-20 bg-brand-primary text-brand-bg">
        <div className="max-w-8xl mx-auto px-6 md:px-12">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-20">
            <span className="font-button text-brand-accent tracking-widest uppercase text-sm mb-4 block">
              Why LIKS
            </span>
            <h2 className="font-display text-4xl md:text-5xl mb-6">
              The LIKS Distinction
            </h2>
            <p className="font-body text-brand-accent text-lg leading-relaxed">
              An education designed not merely for employment, but for visionary
              leadership and innovation within the premium service sector.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                icon: <Star className="w-8 h-8 mb-6 text-brand-accent" />,
                title: 'Global Standards',
                desc: 'Our curriculum is rigorously aligned with international luxury hospitality benchmarks, ensuring your expertise is recognized and respected worldwide.',
              },
              {
                icon: <BookOpen className="w-8 h-8 mb-6 text-brand-accent" />,
                title: 'Immersive Learning',
                desc: 'We prioritize tactile, hands-on training within simulated premium environments, building the muscle memory and confidence required for flawless execution.',
              },
              {
                icon: <Globe className="w-8 h-8 mb-6 text-brand-accent" />,
                title: 'Elite Pathways',
                desc: "Receive structured, personalized guidance to navigate the industry's upper echelons, from entry-level excellence to ambitious entrepreneurial ventures.",
              },
              {
                icon: <Briefcase className="w-8 h-8 mb-6 text-brand-accent" />,
                title: 'Internship & Job Placement',
                desc: 'With over two decades of trusted industry partnerships, we place students in structured internships at top hotels, restaurants, and hospitality brands — with a 95% post-graduation job placement rate.',
              },
            ].map((feature, idx) => (
              <AnimatedSection
                key={idx}
                delay={idx * 0.2}
                className="p-6 md:p-10 rounded-3xl bg-[#633632] border border-[#834d48] hover:bg-[#5a322f] transition-colors duration-500"
              >
                {feature.icon}
                <h3 className="font-display text-2xl mb-4">{feature.title}</h3>
                <p className="font-body text-brand-accent/90 leading-relaxed">
                  {feature.desc}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 md:py-28 bg-brand-primary">
        <div className="max-w-8xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left — price + headline */}
            <AnimatedSection direction="right">
              <span className="font-button text-brand-accent tracking-widest uppercase text-sm mb-6 block">
                Tuition
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-brand-bg leading-tight mb-6">
                Clear,{' '}
                <span className="italic font-serifAlt">Flexible</span>{' '}
                Pricing
              </h2>
              <p className="font-body text-brand-accent text-lg leading-relaxed mb-8">
                Transparent, flexible pricing across our 3 available courses —
                choose the combination that fits your goals.
              </p>

              {/* Pricing tiers */}
              <div className="space-y-3 mb-6">
                {[
                  { label: 'All 3 Courses (Full Bundle)', price: '450,000' },
                  { label: 'Mixology & Service Excellence', price: '300,000' },
                  { label: 'Barista & Service Excellence', price: '250,000' },
                ].map((tier) => (
                  <div key={tier.label} className="flex items-center justify-between bg-brand-bg/10 border border-brand-bg/10 rounded-2xl px-5 py-3.5">
                    <span className="font-body text-brand-accent text-sm">{tier.label}</span>
                    <span className="font-display text-xl text-brand-bg font-medium whitespace-nowrap ml-4">{tier.price} <span className="font-button text-xs text-brand-accent">RWF</span></span>
                  </div>
                ))}
              </div>

              {/* Admission fee note */}
              <p className="font-body text-brand-accent/60 text-xs mb-6 leading-relaxed">
                * A non-refundable admission fee of <span className="text-brand-bg/80">RWF 15,000</span> applies for interviews &amp; enrollment.
              </p>

              <div className="flex items-center gap-2 bg-brand-bg/10 border border-brand-bg/15 rounded-xl px-4 py-2.5 mb-6 w-fit">
                <svg className="w-4 h-4 text-brand-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="font-body text-sm text-brand-accent">
                  MoMo Code: <span className="font-medium text-brand-bg">0002276</span>
                </span>
              </div>
              <div>
                <Button
                  href="/register"
                  size="lg"
                  className="bg-brand-bg text-brand-primary hover:bg-brand-accent"
                >
                  Register Interest
                </Button>
              </div>
            </AnimatedSection>

            {/* Right — inclusions card + course pills */}
            <AnimatedSection direction="left" delay={0.2}>
              <div className="bg-[#5a3230] rounded-3xl p-8 md:p-10 border border-[#7a4542]">
                <h3 className="font-display text-2xl text-brand-bg mb-6">
                  What's Included
                </h3>
                <div className="space-y-4 mb-8">
                  {[
                    'Full course tuition',
                    'Hands-on practical training',
                    'LIKS certification upon completion',
                    'Career placement support',
                    'Industry internship access',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 font-body text-brand-accent/90">
                      <span className="w-5 h-5 rounded-full bg-brand-bg/15 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-brand-bg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      {item}
                    </div>
                  ))}
                </div>

                <div className="border-t border-brand-bg/10 pt-6">
                  <p className="font-button text-xs tracking-widest uppercase text-brand-accent mb-4">
                    Available Courses
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {courses.map((course) => (
                      <span
                        key={course.id}
                        className="bg-brand-bg/10 text-brand-bg/80 text-xs font-button px-3 py-1.5 rounded-full border border-brand-bg/10 hover:bg-brand-bg/20 transition-colors"
                      >
                        {course.title}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>

          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24 md:py-32 bg-brand-bg">
        <div className="max-w-8xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <AnimatedSection>
              <span className="font-button text-brand-secondary tracking-widest uppercase text-sm mb-4 block">
                Courses
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-brand-primary mb-4">
                Our Courses
              </h2>
              <p className="font-body text-brand-ink/70 text-lg max-w-xl">
                Comprehensive, industry-aligned training designed for the modern
                hospitality professional.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <Button href="/courses" variant="outline">
                View All Courses
              </Button>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {featuredCourses.map((course, idx) => (
              <AnimatedSection key={course.id} delay={idx * 0.2}>
                <Link
                  to={`/courses/${course.slug}`}
                  className="group block h-full"
                >
                  <div className="bg-white rounded-3xl overflow-hidden shadow-soft h-full flex flex-col transition-all duration-500 hover:shadow-soft-lg hover:-translate-y-2">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-brand-ink/10 group-hover:bg-transparent transition-colors duration-500" />
                      {/* Category label */}
                      <div className="absolute top-4 left-4 bg-brand-primary/90 backdrop-blur-sm px-3 py-1 rounded-full font-button text-[10px] font-semibold text-brand-bg tracking-wider uppercase">
                        {course.category}
                      </div>
                      <div className="absolute top-4 right-4 bg-brand-bg/95 backdrop-blur-sm px-4 py-1.5 rounded-full font-button text-xs font-semibold text-brand-primary shadow-sm">
                        {course.duration}
                      </div>
                      {/* Hover overlay with sliding caption */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-ink/80 via-brand-ink/40 to-transparent p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                        <p className="font-body text-brand-bg/90 text-sm leading-relaxed line-clamp-2">
                          {course.shortDescription}
                        </p>
                      </div>
                    </div>
                    <div className="p-5 sm:p-8 flex flex-col flex-grow">
                      <h3 className="font-display text-xl sm:text-2xl text-brand-primary mb-2 sm:mb-3 group-hover:text-brand-secondary transition-colors">
                        {course.title}
                      </h3>
                      <p className="font-body text-brand-ink/70 mb-4 sm:mb-6 flex-grow leading-relaxed text-sm sm:text-base">
                        {course.shortDescription}
                      </p>
                      <div className="flex items-center text-brand-primary font-button text-sm font-medium">
                        Explore Programme{' '}
                        <ChevronRight
                          size={16}
                          className="ml-1 group-hover:translate-x-1 transition-transform"
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/hospitality leadership.jpg"
            alt="LIKS hospitality leadership and professional training"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-brand-primary/95 mix-blend-multiply" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-brand-bg">
          <AnimatedSection>
            <h2 className="font-display text-4xl md:text-6xl mb-6 leading-tight">
              Your Legacy Begins Here
            </h2>
            <p className="font-body text-lg md:text-xl text-brand-accent mb-10 max-w-2xl mx-auto leading-relaxed">
              Be among the select few to experience a new standard of
              hospitality education in Rwanda. Register your interest to secure
              your place in our next intake.
            </p>
            <Button
              href="/register"
              size="lg"
              className="bg-brand-bg text-brand-primary hover:bg-brand-accent shadow-soft-lg"
            >
              Register Interest
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
