/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from 'react';
import { Star, ArrowRight, Trophy, Calendar, Send, ChevronDown, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { TubesBackground } from './components/TubesBackground';
import { CountUp } from './components/CountUp';
import { useSound } from './hooks/useSound';
import { Loader } from './components/Loader';

const RevealText = ({ text, className }: { text: string; className?: string }) => {
  const letters = Array.from(text);
  return (
    <div className={className}>
      {letters.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.03 }}
          viewport={{ once: true }}
        >
          {char}
        </motion.span>
      ))}
    </div>
  );
};

export default function App() {
  const [currentTime, setCurrentTime] = useState('11:11 PM');
  const [isScrolled, setIsScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { playSound, isMuted, toggleMute } = useSound();
  const hasPlayedStartup = useRef(false);
  const timelineRef = useRef<HTMLElement>(null);
  
  // Motion scroll handling
  const { scrollYProgress } = useScroll();
  const { scrollYProgress: timelineScroll } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"]
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 600], [1, 0.95]);
  
  const cardUpY = useTransform(scrollY, [0, 3000], [0, -200]);
  const cardDownY = useTransform(scrollY, [0, 3000], [0, 200]);

  useEffect(() => {
    if (isLoading) {
      document.body.classList.add('loading');
    } else {
      document.body.classList.remove('loading');
    }
  }, [isLoading]);

  useEffect(() => {
    // Reveal Elements on Scroll using Intersection Observer
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // Navbar Scroll Effect
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // Update Time Clock
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12;
      setCurrentTime(`${hours}:${minutes} ${ampm}`);
    };
    const timer = setInterval(updateTime, 60000);
    updateTime();

    return () => {
      revealObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, []);

  const faqData = [
    {
      q: "Who can participate?",
      a: "Anyone with a passion for innovation! Students, professionals, and enthusiasts from all backgrounds are welcome."
    },
    {
      q: "Is it free?",
      a: "Yes, participation in the HackNexus Innovation Challenge is completely free of charge."
    },
    {
      q: "Team size?",
      a: "You can participate individually or in teams of up to 4 members."
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] selection:bg-[#FF4500] selection:text-white">
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ 
          opacity: isLoading ? 0 : 1, 
          scale: isLoading ? 0.98 : 1,
          transition: { duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96], delay: 0.2 }
        }}
        className="relative"
      >
        {/* Global Noise Overlay */}
      <div className="noise-overlay"></div>

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#FF4500] z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav 
        id="main-nav" 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled 
            ? 'py-4 bg-[#050505]/40 backdrop-blur-lg border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]' 
            : 'py-8 bg-white/5 backdrop-blur-md border-white/5'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <motion.a 
            whileHover={{ scale: 1.05, textShadow: "0 0 15px rgba(255, 69, 0, 0.6)" }}
            onMouseEnter={() => playSound('hover', 0.1)}
            whileTap={{ scale: 0.95 }}
            href="#" 
            className="text-2xl font-bold tracking-tighter font-serif hover:text-[#FF4500] transition-all duration-300"
          >
            HackNexus.
          </motion.a>
          
          <div className="hidden lg:flex items-center space-x-8">
            {['About', 'Themes', 'Timeline', 'Prizes', 'FAQ', 'Contact'].map((item) => (
              <motion.a
                key={item}
                whileHover={{ y: -2 }}
                onMouseEnter={() => playSound('hover', 0.2)}
                onClick={() => playSound('click', 0.3)}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-gray-400 hover:text-white transition-all duration-300 relative group hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#FF4500] transition-all duration-300 group-hover:w-full shadow-[0_0_8px_#FF4500]"></span>
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                toggleMute();
                if (isMuted) playSound('click', 0.3);
              }}
              className="p-2 rounded-full border border-white/10 bg-white/5 text-gray-400 hover:text-white transition-all"
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </motion.button>

            <motion.a 
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(255, 69, 0, 0.5)" }}
              onMouseEnter={() => playSound('hover', 0.2)}
              onClick={() => playSound('click', 0.4)}
              whileTap={{ scale: 0.95 }}
              href="#contact" 
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium bg-white text-black hover:bg-[#FF4500] hover:text-white transition-all duration-300 pulse-glow border-glow"
            >
              Register Now
            </motion.a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden bg-[#050505]">
        <TubesBackground className="absolute inset-0 z-0">
          {/* Background Atmosphere & Light Reflections */}
          <div className="absolute inset-0 z-0 pointer-events-none select-none">
            {/* Animated Light Reflection */}
            <motion.div 
              animate={{ 
                x: ['-100%', '100%'],
                opacity: [0, 0.2, 0]
              }}
              transition={{ 
                duration: 8, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 z-5"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050505] z-10"></div>
          </div>

          {/* Floating Surrealist Elements - Refined positioning to frame the text */}
          <div className="absolute left-[-5%] top-[15%] md:left-[5%] md:top-[10%] w-[35vw] md:w-[25vw] max-w-[600px] z-10 pointer-events-none mix-blend-hard-light opacity-60 animate-float-left neon-glow-cyan">
            <img 
              src="https://framerusercontent.com/images/KNhiA5A2ykNYqNkj04Hk6BVg5A.png?width=1540&height=1320" 
              alt="Hand Reaching" 
              className="w-full h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="absolute right-[-5%] bottom-[15%] md:right-[5%] md:bottom-[10%] w-[30vw] md:w-[20vw] max-w-[500px] z-10 pointer-events-none mix-blend-hard-light opacity-60 animate-float-right neon-glow-purple">
            <img 
              src="https://framerusercontent.com/images/X89VFCABCEjjZ4oLGa3PjbOmsA.png?width=1542&height=1002" 
              alt="Hand Receiving" 
              className="w-full h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Hero Content - Perfectly centered between hands */}
          <div className="container mx-auto px-6 relative z-20 text-center flex flex-col items-center justify-center h-full pt-32 pb-20">
            <motion.div 
              style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
              className="max-w-4xl mx-auto"
            >
              <div className="mb-8">
                <RevealText 
                  text="HackNexus." 
                  className="text-5xl md:text-7xl lg:text-8xl font-medium leading-[0.9] tracking-[-0.04em] text-[#ffe0e0] mix-blend-overlay font-serif shimmer-text block pointer-events-auto select-text" 
                />
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 1 }}
                  className="pointer-events-auto select-text"
                >
                  <span className="italic font-light text-3xl md:text-5xl lg:text-6xl text-[#ffe0e0]/80 block mt-4 font-serif tracking-tight">
                    The Innovation Challenge.
                  </span>
                </motion.div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1 }}
                className="max-w-xl mx-auto mb-16 pointer-events-auto select-text"
              >
                <p className="text-sm md:text-base text-[#ffe0e0]/60 font-light tracking-[0.2em] leading-relaxed mix-blend-overlay uppercase"
                   style={{ textShadow: '0 0 8px rgba(255,255,255,0.3)' }}>
                  The primary gateway for participants to explore event details, themes, timelines, and registration.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="flex flex-col items-center gap-6"
              >
                <motion.a 
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  href="#contact" 
                  className="relative group cursor-pointer pointer-events-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="absolute inset-0 bg-[#FF4500]/40 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  <div className="relative border border-white/10 bg-white/5 backdrop-blur-md px-12 py-5 rounded-full flex items-center gap-4 text-sm text-white font-medium uppercase tracking-[0.3em] hover:bg-white/10 transition-all duration-500 border-glow">
                    <span>Register Now</span>
                    <Sparkles className="w-4 h-4 text-[#FF4500] animate-pulse" />
                  </div>
                </motion.a>
                
                <div className="flex items-center gap-6 text-[10px] md:text-xs text-white/30 uppercase tracking-[0.4em] mt-12 font-mono">
                  <span id="current-time" className="text-[#FF4500]">{currentTime}</span>
                  <span className="w-px h-4 bg-white/10"></span>
                  <span>GLOBAL INNOVATION HUB</span>
                  <span className="w-px h-4 bg-white/10"></span>
                  <span className="animate-pulse">LIVE</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </TubesBackground>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl lg:text-6xl leading-tight text-white/90 mb-12 font-serif"
            >
              About HackNexus
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-xl md:text-2xl text-gray-500 leading-relaxed font-light"
            >
              Many hackathon platforms suffer from poor structure, weak visual hierarchy, and low engagement. HackNexus focuses on creating a modern, participant-centric experience that enhances usability, accessibility, and engagement.
            </motion.p>
          </div>

          {/* Stats Section */}
          <div className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { label: "Participants", value: 500, suffix: "+" },
              { label: "Mentors", value: 50, suffix: "+" },
              { label: "Countries", value: 20, suffix: "+" },
              { label: "Prize Pool", value: 10000, prefix: "$", suffix: "+" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 group"
              >
                <div className="text-4xl md:text-5xl font-serif shimmer-text mb-2">
                  <CountUp to={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <div className="text-xs uppercase tracking-[0.3em] text-gray-500 group-hover:text-white transition-colors">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Logo Grid (Sponsors) */}
          <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            {['TECHCORP', 'FUTURE', 'NEXUS', 'ORBIT'].map((sponsor, i) => (
              <motion.div 
                key={sponsor}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="font-bold text-xl tracking-widest hover:text-[#FF4500] cursor-default transition-colors"
              >
                {sponsor}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Themes Section */}
      <section id="themes" className="py-40 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-32 text-center">
            <RevealText text="Explore our innovation tracks" className="text-5xl md:text-7xl font-serif inline-block" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Card 1 - AI */}
            <motion.div 
              style={{ y: cardDownY }}
              whileHover={{ 
                scale: 1.02, 
                rotateY: 8, 
                rotateX: -8,
                z: 50
              }}
              onMouseEnter={() => playSound('hover', 0.2)}
              onClick={() => playSound('click', 0.4)}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="bg-[#FF4500] rounded-3xl p-8 md:p-12 aspect-[4/5] flex flex-col justify-between shadow-2xl hover:shadow-[0_30px_80px_rgba(255,69,0,0.5)] transition-all duration-500 group cursor-pointer relative overflow-hidden perspective-1000"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="flex justify-between items-start relative z-10">
                <div className="w-14 h-14 rounded-full bg-black/10 flex items-center justify-center group-hover:rotate-[360deg] transition-transform duration-700">
                  <Star className="text-black w-7 h-7" />
                </div>
                <span className="text-black font-bold text-sm border border-black/20 px-4 py-1 rounded-full">01</span>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-4xl md:text-5xl lg:text-6xl text-black mb-6 leading-none tracking-tighter font-serif">
                  AI & <br />Innovation
                </h3>
                <p className="text-black/80 text-lg leading-relaxed font-medium">
                  Build intelligent systems and futuristic solutions using AI. Push the boundaries of what's possible with machine learning.
                </p>
              </div>
              
              <div className="w-full h-px bg-black/20 mt-8 relative z-10"></div>
            </motion.div>

            {/* Card 2 - Web */}
            <motion.div 
              style={{ y: cardUpY }} 
              whileHover={{ 
                scale: 1.02, 
                rotateY: -8, 
                rotateX: -8,
                z: 50
              }}
              onMouseEnter={() => playSound('hover', 0.2)}
              onClick={() => playSound('click', 0.4)}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="md:mt-24 bg-[#111] border border-white/10 rounded-3xl p-8 md:p-12 aspect-[4/5] flex flex-col justify-between shadow-2xl group cursor-pointer hover:border-[#FF4500]/50 hover:shadow-[0_30px_80px_rgba(0,0,0,0.8)] transition-all duration-500 relative overflow-hidden perspective-1000"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF4500]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="flex justify-between items-start relative z-10">
                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-125 transition-transform duration-700">
                  <ArrowRight className="text-white w-7 h-7 -rotate-45" />
                </div>
                <span className="text-white/50 font-bold text-sm border border-white/10 px-4 py-1 rounded-full">02</span>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-none tracking-tighter font-serif">
                  Web & <br />UI/UX
                </h3>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Design and develop modern, user-friendly web experiences. Create interfaces that are as beautiful as they are functional.
                </p>
              </div>
              
              <div className="w-full h-px bg-white/10 mt-8 relative z-10"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="timeline" ref={timelineRef} className="py-32 relative bg-[#080808]">
        <div className="container mx-auto px-6">
          <div className="mb-20 text-center">
            <h2 className="text-5xl md:text-6xl font-serif shimmer-text">The Timeline</h2>
          </div>
          
          <div className="max-w-3xl mx-auto relative">
            {/* Journey Line */}
            <div className="absolute left-6 top-6 bottom-6 w-0.5 -translate-x-1/2 hidden md:block pointer-events-none">
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 2 100">
                <line x1="1" y1="0" x2="1" y2="100" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
                <motion.line 
                  x1="1" y1="0" x2="1" y2="100" 
                  stroke="#FF4500" 
                  strokeWidth="2"
                  style={{ pathLength: timelineScroll }}
                  className="drop-shadow-[0_0_8px_#FF4500]"
                />
              </svg>
            </div>

            {[
              { title: "Registration Opens", date: "April 15, 2024", icon: <ArrowRight className="w-5 h-5" /> },
              { title: "HackNexus Begins", date: "May 10, 2024", icon: <Calendar className="w-5 h-5" /> },
              { title: "Submission Deadline", date: "May 12, 2024", icon: <Star className="w-5 h-5" /> },
              { title: "Results Announcement", date: "May 20, 2024", icon: <Trophy className="w-5 h-5" /> }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                onMouseEnter={() => playSound('hover', 0.1)}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-8 mb-12 last:mb-0 group"
              >
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#FF4500] group-hover:bg-[#FF4500]/10 transition-all duration-500">
                  {item.icon}
                </div>
                <div className="flex-1 border-b border-white/5 pb-4 group-hover:border-white/20 transition-colors">
                  <h3 className="text-xl font-medium text-white/90 group-hover:text-[#FF4500] transition-colors">{item.title}</h3>
                  <p className="text-gray-500 text-sm uppercase tracking-widest mt-1">{item.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Prizes Section */}
      <section id="prizes" className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="mb-20 text-center">
            <h2 className="text-5xl md:text-6xl font-serif">The Prizes</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { rank: "1st Prize", amount: 5000, desc: "Grand winner of the HackNexus Challenge" },
              { rank: "2nd Prize", amount: 3000, desc: "Runner up with exceptional execution" },
              { rank: "3rd Prize", amount: 1500, desc: "Third place for creative problem solving" }
            ].map((prize, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-[#111] border border-white/5 rounded-3xl p-10 text-center hover:border-[#FF4500]/30 transition-all duration-500 relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-[#FF4500]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                <div className="w-16 h-16 rounded-full bg-[#FF4500]/10 flex items-center justify-center mx-auto mb-6 relative z-10">
                  <Trophy className="text-[#FF4500] w-8 h-8" />
                </div>
                <h3 className="text-xl text-gray-400 uppercase tracking-widest mb-2 relative z-10">{prize.rank}</h3>
                <div className="text-4xl md:text-5xl font-serif mb-4 relative z-10 shimmer-text">
                  <CountUp to={prize.amount} prefix="$" />
                </div>
                <p className="text-gray-500 text-sm leading-relaxed relative z-10">{prize.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-32 relative bg-[#080808]">
        <div className="container mx-auto px-6">
          <div className="mb-20 text-center">
            <h2 className="text-5xl md:text-6xl font-serif">Common Questions</h2>
          </div>
          
          <div className="max-w-3xl mx-auto">
            {faqData.map((faq, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="mb-4 border border-white/5 rounded-2xl overflow-hidden hover:border-white/20 transition-colors"
              >
                <button 
                  onClick={() => {
                    setOpenFaq(openFaq === i ? null : i);
                    playSound('click', 0.3);
                  }}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <span className="text-lg font-medium text-white/90">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-gray-400 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Registration Section */}
      <section id="contact" className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="mb-20 text-center">
            <h2 className="text-5xl md:text-6xl font-serif shimmer-text">Join the Challenge</h2>
            <p className="text-gray-500 mt-4 max-w-lg mx-auto">Ready to innovate? Fill out the form below to secure your spot in HackNexus.</p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <motion.form 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6" 
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-medium">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#FF4500] focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-[#FF4500]/50" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-medium">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#FF4500] focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-[#FF4500]/50" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-medium">Team Name</label>
                <input type="text" placeholder="The Innovators" className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#FF4500] focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-[#FF4500]/50" />
              </div>
              <motion.button 
                whileHover={{ scale: 1.02, backgroundColor: "#FF4500", color: "#fff" }}
                whileTap={{ scale: 0.98 }}
                onMouseEnter={() => playSound('hover', 0.2)}
                onClick={() => playSound('success', 0.5)}
                className="w-full bg-white text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 group pulse-glow"
              >
                <span>Submit Registration</span>
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-[#050505] relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
            <div className="w-full md:w-auto">
              <motion.h2 
                whileHover={{ color: "#FF4500" }}
                className="text-[10vw] leading-[0.8] tracking-tighter text-white/10 font-bold select-none cursor-default transition-colors"
              >
                HACKNEXUS.
              </motion.h2>
            </div>
            
            <div className="flex flex-col gap-8 text-right">
              <div className="flex flex-col gap-4 text-gray-400">
                {['Instagram', 'Twitter', 'LinkedIn'].map((social) => (
                  <motion.a 
                    key={social}
                    whileHover={{ x: -5, color: "#fff" }}
                    onMouseEnter={() => playSound('hover', 0.1)}
                    onClick={() => playSound('click', 0.3)}
                    href="#" 
                    className="transition-colors"
                  >
                    {social}
                  </motion.a>
                ))}
              </div>
              <p className="text-sm text-gray-600">© 2024 HackNexus. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
      </motion.div>
    </div>
  );
}
