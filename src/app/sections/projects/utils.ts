import { Project, Skill } from "./types";

// Simplified filtering logic that uses skill categories directly from site data
export const filterProjectsByCategory = (projects: Project[], category: string, skills: Skill[]) => {
  if (category === 'all') {
    return projects;
  }
  
  // Create a map of skill names to their categories for quick lookup
  const skillCategoryMap = skills.reduce((map, skill) => {
    map[skill.name.toLowerCase()] = skill.category;
    return map;
  }, {} as Record<string, string>);
  
  return projects.filter(project => 
    project.skills.some(skill => {
      const skillLower = skill.toLowerCase();
      return skillCategoryMap[skillLower] === category;
    })
  );
};

export const filterProjectsBySkill = (projects: Project[], skillName: string) => {
  return projects.filter(project => 
    project.skills.some(skill => skill.toLowerCase() === skillName.toLowerCase())
  );
};

export const getSkillsForCategory = (skills: Skill[], category: string) => {
  if (category === 'all') {
    return skills;
  }
  
  return skills.filter(skill => skill.category === category);
};

const getProjectTimestamp = (project: Project) => {
  const raw = project.date || project.startDate;
  const ts = raw ? new Date(raw).getTime() : 0;
  return Number.isNaN(ts) ? 0 : ts;
};

export const sortProjects = (projects: Project[]) => {
  return projects.sort((a, b) => {
    // First, prioritize featured projects
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;

    // Sort featured projects by date (most recent first)
    if (a.featured && b.featured) {
      const dateDiff = getProjectTimestamp(b) - getProjectTimestamp(a);
      if (dateDiff !== 0) return dateDiff;

      const aOrder = a.order ?? Number.POSITIVE_INFINITY;
      const bOrder = b.order ?? Number.POSITIVE_INFINITY;
      return aOrder - bOrder;
    }

    // For regular projects, prioritize ongoing projects then most recent date
    const aIsOngoing = !a.endDate;
    const bIsOngoing = !b.endDate;

    if (aIsOngoing && !bIsOngoing) return -1;
    if (!aIsOngoing && bIsOngoing) return 1;

    return getProjectTimestamp(b) - getProjectTimestamp(a);
  });
};