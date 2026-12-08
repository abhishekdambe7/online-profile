"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, GitBranch, Globe, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden px-5 pt-20 sm:px-8"
    >
      <div
        className="hero-grid absolute inset-0 opacity-40"
        aria-hidden="true"
      />
      <div
        className="hero-glow absolute top-[20%] left-[65%] h-72 w-72 rounded-full"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-6xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex flex-wrap gap-2"
        >
          <span className="status-pill">
            <span className="status-dot" />
            {profile.availability}
          </span>
          <span className="status-pill">{profile.experience} experience</span>
        </motion.div>
        <motion.p
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-accent mb-4 font-mono text-sm"
        >
          Hello, I&apos;m
        </motion.p>
        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.65 }}
          className="max-w-4xl text-5xl leading-[1.02] font-semibold tracking-[-0.055em] sm:text-7xl lg:text-[5.5rem]"
        >
          {profile.name}
        </motion.h1>
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.65 }}
          className="text-muted mt-5 max-w-3xl text-xl font-medium sm:text-3xl"
        >
          <span className="text-foreground">{profile.title}</span>
          <br className="hidden sm:block" /> Building scalable, maintainable
          experiences for enterprise-scale products.
        </motion.p>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.44 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <a href="#projects" className="button-primary">
            View work <ArrowDown size={16} />
          </a>
          <a href="/Abhishek_Dambe_Resume.pdf" className="button-secondary">
            Download resume <Download size={16} />
          </a>
          <a href="#contact" className="button-secondary">
            Contact me
          </a>
        </motion.div>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.58 }}
          className="mt-8 flex items-center gap-2"
        >
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="icon-button"
            aria-label="LinkedIn"
          >
            <Globe size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="icon-button"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
