import { motion } from 'framer-motion';
import { Briefcase, CalendarDays, MapPin } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const EXPERIENCES = [
  {
    company: 'Infotact Solutions',
    role: 'Web Development Intern (Associate L1)',
    location: 'Remote',
    period: 'November 2026 – Present',
    points: [
      'Contributed to backend and application development tasks for a multi-tenant billing and invoice management system.',
      'Developed Update Invoice and Delete Invoice REST APIs.',
      'Worked on request validation, tenant isolation, and idempotency handling.',
      'Worked with MongoDB for invoice and transaction data.',
      'Tested API endpoints using Postman.',
      'Used GitHub branches and commits and collaborated with team members.',
    ],
  },
  {
    company: 'CodeAlpha',
    role: 'Full Stack Development Intern',
    location: 'Remote',
    period: 'November 2026 – Present',
    points: [
      'Completed practical application development assignments.',
      'Tested application features and performed debugging to identify and resolve issues.',
      'Applied iterative improvements based on testing feedback and project requirements.',
      'Collaborated through assigned development tasks and maintained project updates.',
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 scroll-mt-20">
      <div className="section-padding">
        <SectionHeading
          badge="Experience"
          title="Professional Experience"
          subtitle="Hands-on backend and application development experience."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {EXPERIENCES.map((experience, i) => (
            <motion.article
              key={experience.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 sm:p-8"
            >
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-400 shrink-0">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{experience.company}</h3>
                  <p className="text-accent-300 font-medium mt-1">{experience.role}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-navy-400 mb-5">
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {experience.location}
                </span>
                <span className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4" />
                  {experience.period}
                </span>
              </div>

              <ul className="space-y-3">
                {experience.points.map((point) => (
                  <li key={point} className="flex gap-3 text-navy-300 text-sm leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-400 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
