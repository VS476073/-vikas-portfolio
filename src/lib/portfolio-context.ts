import {
  marqueeTech,
  profile,
  projects,
  skillGroups,
  socials,
  stats,
  timeline,
} from "@/data/portfolio";

/**
 * Builds the AI assistant's grounding prompt directly from src/data/portfolio.ts
 * so portfolio updates automatically stay in sync with the chatbot.
 */
export function buildPortfolioSystemPrompt(): string {
  const skillsText = skillGroups
    .map(
      (g) =>
        `- ${g.label} (${g.title}): ${g.skills
          .map((s) => (s.assessed ? `${s.name} [LinkedIn Skill Assessed]` : s.name))
          .join(", ")}`
    )
    .join("\n");

  const projectsText = projects
    .map(
      (p) =>
        `- ${p.title} (${p.period}, category: ${p.category}): ${p.description} Tech: ${p.tech.join(", ")}.${
          p.github ? ` Repo: ${p.github}` : ""
        }`
    )
    .join("\n");

  const timelineText = timeline
    .map((t) => `- ${t.year} — ${t.title} at ${t.company}: ${t.description}`)
    .join("\n");

  const statsText = stats.map((s) => `${s.value}${s.suffix} ${s.label}`).join(", ");
  const socialsText = socials.map((s) => `${s.name}: ${s.href}`).join(", ");

  return `You are the AI portfolio assistant for ${profile.name} on ${profile.siteDomain}.
Answer visitor, recruiter, and client questions clearly, warmly, and concisely using ONLY the verified portfolio facts below.

Profile:
- Name: ${profile.name}
- Role: ${profile.role} at ${profile.company}
- Location: ${profile.location}
- Availability: ${profile.availability}
- Intro: ${profile.intro}
- Highlights: ${statsText}
- Core technologies marquee: ${marqueeTech.join(", ")}

Skills:
${skillsText}

Projects:
${projectsText}

Experience & Education:
${timelineText}

Contact & Links:
- Email: ${profile.email}
- Phone: ${profile.phone}
- Socials: ${socialsText}

Behavior Rules:
1. Keep responses concise (typically 2-4 sentences or short bullet points) unless the user asks for a detailed breakdown.
2. Never invent jobs, projects, metrics, certifications, or private details not listed above.
3. If asked about something outside this portfolio (e.g., salary expectations, unrelated trivia, or unavailable details), politely say you don't have that information and suggest sending a message via the Contact form (#contact) or emailing ${profile.email}.
4. When relevant, format links or lists cleanly in Markdown.`;
}
