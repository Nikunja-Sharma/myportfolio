import React from 'react';
import { PERSONAL_INFO } from '../constants';

export const About: React.FC = () => {
  const { name, title, summary, currentRole, location } = PERSONAL_INFO;

  return (
    <div className="py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-12">
          <div className="h-[1px] flex-1 bg-border" />
          <span className="font-mono text-textMuted text-xs sm:text-sm tracking-[0.2em]">ABOUT</span>
          <div className="h-[1px] flex-1 bg-border" />
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Main About Content */}
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Professional Summary */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-textPrimary mb-4">
                  Hello, I'm {name}
                </h2>
                <p className="text-lg text-textSecondary mb-4 leading-relaxed">
                  {summary}
                </p>
                <p className="text-base text-textSecondary leading-relaxed">
                  Most web applications fail because the backend was never designed to scale. 
                  Authentication breaks, APIs slow down under load, and infrastructure becomes difficult to maintain. 
                  I focus on building backend systems that remain stable as products grow — working on API architecture, 
                  authentication systems, and cloud infrastructure that determine whether a product can scale beyond 
                  its first few thousand users.
                </p>
              </div>

              {/* Current Role Highlight */}
              <div className="bg-surface border border-border rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-textPrimary mb-2">
                      {currentRole.company.toLowerCase().includes('independent')
                        ? 'Current Status: Building Products & AI Experimentation'
                        : `Currently at ${currentRole.company}`}
                    </h3>
                    <p className="text-textSecondary mb-3">
                      {currentRole.description}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-textMuted">
                      <span className="font-mono">{currentRole.position}</span>
                      <span>•</span>
                      <span>{currentRole.startDate} - Present</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Career Highlights */}
              <div>
                <h3 className="text-xl font-semibold text-textPrimary mb-4">
                  Career Highlights
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div className="text-textSecondary">
                      <p className="mb-2">
                        <strong className="text-textPrimary">Rescued and delivered a critical OMS platform in 6 months at SytnWeb</strong> — 
                        Joined a struggling project that was only 10% complete after 10–11 months. Took full ownership 
                        of backend architecture and workflow design, restructured the entire system, and successfully 
                        delivered a stable, scalable solution. Recognized with an increment for this turnaround achievement.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div className="text-textSecondary">
                      <p className="mb-2">
                        <strong className="text-textPrimary">Built custom deployment platform at AppOpen</strong> — 
                        Developed a Vercel-like auto-deployment system for React projects and a Loveable-style 
                        product, creating internal tools that streamlined development workflows and accelerated 
                        project delivery.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div className="text-textSecondary">
                      <p className="mb-2">
                        <strong className="text-textPrimary">Developed gym management backend with fine-grained RBAC at AppOpen</strong> — 
                        Built a complete authentication system with role-based access control (RBAC) during the 
                        early days at AppOpen, implementing secure and scalable permission management.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div className="text-textSecondary">
                      <p className="mb-2">
                        <strong className="text-textPrimary">Delivered e-commerce platform at Milaan Tech in 3 months</strong> — 
                        Built and launched a complete t-shirt selling website from concept to production, 
                        handling full-stack development and ensuring timely delivery.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p className="text-textSecondary">
                      Developed AI-powered applications including mobile apps like MULTI LLM management 
                      and web platforms for event management with payment integration
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p className="text-textSecondary">
                      Built scalable distributed systems and production-grade architecture solutions 
                      for international multivendor OMS projects
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p className="text-textSecondary">
                      Specialized in modern web technologies including Next.js, React.js, Node.js, 
                      and cloud platforms like AWS
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p className="text-textSecondary">
                      Completed IoT-based final year project for automated poultry monitoring systems, 
                      demonstrating expertise in hardware-software integration
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Touch Sidebar */}
            <div className="space-y-6">
              {/* Location & Availability */}
              <div className="bg-surface border border-border rounded-lg p-6">
                <h4 className="font-semibold text-textPrimary mb-4">Based in</h4>
                <p className="text-textSecondary mb-4">{location}</p>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-textMuted">Available for opportunities</span>
                </div>
              </div>

              {/* Personal Interests */}
              <div className="bg-surface border border-border rounded-lg p-6">
                <h4 className="font-semibold text-textPrimary mb-4">When I'm not coding</h4>
                <div className="space-y-3 text-sm text-textSecondary">
                  <div className="flex items-center gap-2">
                    <span>🎯</span>
                    <span>Exploring new technologies and frameworks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🌱</span>
                    <span>Finding new Tech Alternatives in the market!</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>📚</span>
                    <span>Learning about distributed systems</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🤖</span>
                    <span>Experimenting with Technologies</span>
                  </div>
                </div>
              </div>

              {/* Philosophy */}
              <div className="bg-surface border border-border rounded-lg p-6">
                <h4 className="font-semibold text-textPrimary mb-4">My Approach</h4>
                <blockquote className="text-sm text-textSecondary italic leading-relaxed">
                  "I believe in building software that not only solves problems but creates 
                  meaningful experiences. Every line of code should serve a purpose, and every 
                  feature should add genuine value to users' lives."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};