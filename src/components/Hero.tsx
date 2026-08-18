import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

export const HERO_CONFIG = {
  IMAGE_DISPLAY_TIME: 5000,
  TRANSITION_DURATION: 1200,

  // File inside: public/video/catering/catering.mp4
  // Browser URL: /video/catering/catering.mp4
  VIDEO_SRC: '/video/catering/catering.mp4',

  // Optional poster shown while the video is loading
  POSTER_SRC: '/images/sadhya1.webp',

  IMAGE_SRC:
    'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=2400&q=90',
};

export const Hero: React.FC = () => {
  const [currentMode, setCurrentMode] = useState<'video' | 'image'>('video');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // --------------------------------------------------
  // PRELOAD IMAGE
  // --------------------------------------------------
  useEffect(() => {
    const img = new Image();
    img.src = HERO_CONFIG.IMAGE_SRC;
  }, []);

  // --------------------------------------------------
  // VIDEO CONTROL
  // VIDEO → IMAGE → VIDEO
  // --------------------------------------------------
  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const clearExistingTimer = () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    // ----------------------------------------------
    // DEBUG / VIDEO LOADING
    // ----------------------------------------------
    const handleLoadedMetadata = () => {
      console.log('Hero video metadata loaded');
      console.log('Source:', video.currentSrc);
      console.log('Duration:', video.duration);
      console.log(
        'Dimensions:',
        video.videoWidth,
        'x',
        video.videoHeight
      );
    };

    const handleCanPlay = () => {
      console.log('Hero video can play:', video.currentSrc);
    };

    const handlePlaying = () => {
      console.log('Hero video is playing');
    };

    const handleError = () => {
      console.error('Hero video failed to load/play');
      console.error('Source:', video.currentSrc);
      console.error('Video error:', video.error);
    };

    // ----------------------------------------------
    // VIDEO ENDED
    // ----------------------------------------------
    const handleVideoEnded = () => {
      console.log('Hero video ended');

      clearExistingTimer();

      // Fade video out and image in
      setCurrentMode('image');

      // Keep image visible for configured duration
      timerRef.current = setTimeout(() => {
        const vid = videoRef.current;

        if (!vid) return;

        console.log('Returning from image to video');

        // Reset video to beginning
        vid.currentTime = 0;

        // Show video
        setCurrentMode('video');

        // Start video again
        const playPromise = vid.play();

        if (playPromise !== undefined) {
          playPromise.catch((error) => {
            console.warn(
              'Hero video restart was blocked:',
              error
            );
          });
        }
      }, HERO_CONFIG.IMAGE_DISPLAY_TIME);
    };

    // ----------------------------------------------
    // EVENT LISTENERS
    // ----------------------------------------------
    video.addEventListener(
      'loadedmetadata',
      handleLoadedMetadata
    );

    video.addEventListener('canplay', handleCanPlay);

    video.addEventListener('playing', handlePlaying);

    video.addEventListener('error', handleError);

    video.addEventListener('ended', handleVideoEnded);

    // ----------------------------------------------
    // INITIAL PLAY
    // ----------------------------------------------
    const startVideo = async () => {
      try {
        await video.play();

        console.log('Hero video started successfully');
      } catch (error) {
        console.warn(
          'Hero video autoplay was blocked by the browser:',
          error
        );

        // Do NOT treat autoplay failure as a broken MP4.
        // Keep the video mounted.
      }
    };

    startVideo();

    // ----------------------------------------------
    // CLEANUP
    // ----------------------------------------------
    return () => {
      video.removeEventListener(
        'loadedmetadata',
        handleLoadedMetadata
      );

      video.removeEventListener(
        'canplay',
        handleCanPlay
      );

      video.removeEventListener(
        'playing',
        handlePlaying
      );

      video.removeEventListener(
        'error',
        handleError
      );

      video.removeEventListener(
        'ended',
        handleVideoEnded
      );

      clearExistingTimer();
    };
  }, []);

  return (
    <section
      id="hero"
      className="hero relative w-full min-h-screen h-screen overflow-hidden bg-[#111111] flex items-center justify-center"
    >
      {/* ==================================================
          LAYER 1 — HERO VIDEO
          public/video/catering/catering.mp4
          Browser URL: /video/catering/catering.mp4
          ================================================== */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        preload="auto"
        poster={HERO_CONFIG.POSTER_SRC}
        aria-hidden="true"
        className="hero-video absolute inset-0 w-full h-full object-cover object-center pointer-events-none z-[1]"
        style={{
          opacity: currentMode === 'video' ? 1 : 0,

          transform:
            currentMode === 'video'
              ? 'scale(1)'
              : 'scale(1.02)',

          transition: `
            opacity ${HERO_CONFIG.TRANSITION_DURATION}ms
              cubic-bezier(0.22, 1, 0.36, 1),
            transform ${HERO_CONFIG.TRANSITION_DURATION}ms
              cubic-bezier(0.22, 1, 0.36, 1)
          `,
        }}
      >
        <source
          src={HERO_CONFIG.VIDEO_SRC}
          type="video/mp4"
        />
      </video>

      {/* ==================================================
          LAYER 2 — IMAGE
          Appears after video ends
          ================================================== */}
      <div
        aria-hidden="true"
        className="hero-image absolute inset-0 w-full h-full bg-cover bg-center pointer-events-none z-[2]"
        style={{
          backgroundImage: `url("${HERO_CONFIG.IMAGE_SRC}")`,

          opacity:
            currentMode === 'image'
              ? 1
              : 0,

          transform:
            currentMode === 'image'
              ? 'scale(1.03)'
              : 'scale(1)',

          transition: `
            opacity ${HERO_CONFIG.TRANSITION_DURATION}ms
              cubic-bezier(0.22, 1, 0.36, 1),
            transform ${
              HERO_CONFIG.IMAGE_DISPLAY_TIME +
              HERO_CONFIG.TRANSITION_DURATION
            }ms linear
          `,
        }}
      />

      {/* ==================================================
          LAYER 3 — DARK CINEMATIC OVERLAY
          ================================================== */}
      <div
        className="hero-overlay absolute inset-0 pointer-events-none z-[3]"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.65), rgba(0,0,0,0.25), rgba(0,0,0,0.45))',
        }}
      />

      {/* ==================================================
          LAYER 4 — HERO CONTENT
          ================================================== */}
      <div className="hero-content relative z-[4] max-w-6xl mx-auto px-6 md:px-12 text-center text-white pt-20">

        {/* Eyebrow */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.2,
          }}
          className="inline-block mb-6 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[11px] font-sans tracking-[0.3em] uppercase text-[#B08D57]"
        >
          High-End Event & Wedding Catering
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.2,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.35,
          }}
          className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal leading-[1.05] tracking-tight uppercase"
        >
          FOOD. <br className="hidden sm:inline" />

          <span className="italic font-light text-[#E5D7C2]">
            CRAFTED FOR
          </span>

          <br />

          MOMENTS.
        </motion.h1>

        {/* Supporting Text */}
        <motion.p
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.55,
          }}
          className="mt-8 max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-gray-300 font-sans font-light leading-relaxed tracking-wide"
        >
          Modern Catering brings thoughtful menus,
          refined presentation and seamless service
          to weddings, celebrations and unforgettable
          gatherings.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.75,
          }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <a
            href="#contact"
            className="group inline-flex items-center space-x-3 bg-[#111111] hover:bg-[#B08D57] border border-white/20 text-white px-8 py-4 rounded-lg font-sans text-xs tracking-[0.2em] uppercase font-semibold transition-all duration-300 transform hover:-translate-y-1 shadow-2xl"
          >
            <span>PLAN YOUR EVENT</span>

            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
          </a>

          <a
            href="#menu"
            className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/15 px-8 py-4 rounded-lg font-sans text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 transform hover:-translate-y-1"
          >
            EXPLORE OUR MENU
          </a>
        </motion.div>
      </div>

      {/* ==================================================
          SCROLL INDICATOR
          ================================================== */}
      <motion.a
        href="#introduction"
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
          delay: 1,
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-[4] flex flex-col items-center space-y-2 text-gray-400 hover:text-white transition-colors cursor-pointer group"
      >
        <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-gray-300 group-hover:text-[#B08D57] transition-colors">
          SCROLL TO EXPLORE ↓
        </span>

        <motion.div
          animate={{
            y: [0, 6, 0],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <ChevronDown className="w-4 h-4 text-[#B08D57]" />
        </motion.div>
      </motion.a>
    </section>
  );
};