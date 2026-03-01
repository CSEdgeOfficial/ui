import { minimalTemplate } from "../../templates/csedge/minimal";

export function renderPortfolioHtml(data) {
  return minimalTemplate(data.name, data.about, data.image, data.aboutImage, data.projects, data.socialLinks, data.contactLinks, data.theme, data.skills, data.experience, data.education, data.certifications, data.languages, data.testimonials, data.awards);
}
