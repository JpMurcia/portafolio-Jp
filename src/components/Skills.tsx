import { Code2, Database, Layers, Plug, Sparkles } from 'lucide-react'
import { useSkillsHighlight } from '../context/useSkillsHighlight'
import { useContent } from '../context/useContent'
import { SectionHeader } from './ui/SectionHeader'

/** Mismo orden que skillCategories en data/{es,en}/skills.ts. */
const categoryIcons = [Code2, Database, Layers, Plug, Sparkles]

export function Skills() {
  // El chip solo dispara el estado — quien se atenúa es CaseStudyCard en
  // Projects (ver specs/03-component-architecture.md), no los chips entre sí.
  const { setHoveredSkill } = useSkillsHighlight()
  const { skillCategories, uiSkills } = useContent()

  return (
    <section id="skills" className="mx-auto max-w-[1200px] px-5 py-12 sm:px-10 sm:py-16">
      <SectionHeader eyebrow={uiSkills.eyebrow} heading={uiSkills.heading} aside={uiSkills.hint} />

      <div
        className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4"
        onMouseLeave={() => setHoveredSkill(null)}
      >
        {skillCategories.map((category, i) => {
          const Icon = categoryIcons[i % categoryIcons.length]
          return (
            <div key={category.title} className="reveal card card-hover p-5">
              <div className="mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[.08em] text-mute-700 uppercase">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                  <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                </span>
                {category.title}
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.id}
                    onMouseOver={() => setHoveredSkill(skill.id)}
                    className="chip cursor-default transition-colors hover:border-accent/60 hover:bg-accent/10 hover:text-text"
                  >
                    {skill.label}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
