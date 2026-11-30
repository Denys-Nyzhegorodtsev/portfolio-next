/**
 * Inspect mode shows the real source of this build (the Next.js one).
 * The keys below are a contract shared with the Nuxt and Angular builds:
 * the same `data-inspect` key maps to that framework's own files there.
 *
 * The files themselves are served by app/source/[...file]/route.ts, which
 * prerenders every file listed here as plain text. A source is only
 * downloaded when someone opens it.
 */
export interface InspectBlock {
  /** Component name shown in the label, e.g. <HeroSection /> */
  name: string;
  /** Files shown as tabs, paths relative to the project root */
  files: string[];
}

export const blocks: Record<string, InspectBlock | undefined> = {
  nav: { name: 'SiteNav', files: [
    'components/organisms/SiteNav/SiteNav.tsx',
    'components/organisms/SiteNav/SiteNav.types.ts',
    'components/organisms/SiteNav/SiteNav.module.scss',
    'components/atoms/IconButton/IconButton.tsx',
    'components/atoms/IconButton/IconButton.module.scss',
    'components/atoms/NavLink/NavLink.tsx',
    'components/atoms/NavLink/NavLink.module.scss',
    'components/molecules/ThemeSwitcher/ThemeSwitcher.tsx',
    'components/molecules/ThemeSwitcher/ThemeSwitcher.module.scss',
    'lib/theme.ts',
    'components/molecules/LangSwitcher/LangSwitcher.tsx',
    'config/i18n.ts',
    'components/molecules/Logo/Logo.tsx',
    'components/molecules/Logo/Logo.module.scss',
    'lib/icons.tsx',
  ] },
  framework: { name: 'FrameworkSwitcher', files: [
    'components/organisms/FrameworkSwitcher/FrameworkSwitcher.tsx',
    'components/organisms/FrameworkSwitcher/FrameworkSwitcher.types.ts',
    'components/organisms/FrameworkSwitcher/FrameworkSwitcher.module.scss',
    'components/molecules/FrameworkOption/FrameworkOption.tsx',
    'components/molecules/FrameworkOption/FrameworkOption.module.scss',
    'components/atoms/FrameworkLogo/FrameworkLogo.tsx',
    'components/atoms/FrameworkLogo/FrameworkLogo.module.scss',
    'components/atoms/SoonBadge/SoonBadge.tsx',
    'components/atoms/SoonBadge/SoonBadge.module.scss',
    'hooks/useUrlTail.ts',
    'config/frameworks.ts',
  ] },
  hero: { name: 'HeroSection', files: [
    'components/organisms/HeroSection/HeroSection.tsx',
    'components/organisms/HeroSection/HeroSection.types.ts',
    'components/organisms/HeroSection/HeroSection.module.scss',
    'components/molecules/StatusPill/StatusPill.tsx',
    'components/molecules/StatusPill/StatusPill.module.scss',
    'components/atoms/VectorField/VectorField.tsx',
    'components/atoms/VectorField/VectorField.module.scss',
  ] },
  cvMenu: { name: 'CvMenu', files: [
    'components/molecules/CvMenu/CvMenu.tsx',
    'components/molecules/CvMenu/CvMenu.types.ts',
    'components/molecules/CvMenu/CvMenu.module.scss',
    'components/atoms/MagneticButton/MagneticButton.tsx',
    'components/atoms/MagneticButton/MagneticButton.module.scss',
    'content/cv.ts',
  ] },
  avatar: { name: 'HeroAvatar', files: [
    'components/molecules/HeroAvatar/HeroAvatar.tsx',
    'components/molecules/HeroAvatar/HeroAvatar.types.ts',
    'components/molecules/HeroAvatar/HeroAvatar.module.scss',
    'components/molecules/PhotoDialog/PhotoDialog.tsx',
    'components/molecules/PhotoDialog/PhotoDialog.module.scss',
    'components/atoms/PhotoPicture/PhotoPicture.tsx',
  ] },
  portrait: { name: 'HeroPortrait', files: [
    'components/molecules/HeroPortrait/HeroPortrait.tsx',
    'components/molecules/HeroPortrait/HeroPortrait.types.ts',
    'components/molecules/HeroPortrait/HeroPortrait.module.scss',
    'components/atoms/PhotoPicture/PhotoPicture.tsx',
  ] },
  typing: { name: 'TypedRole', files: [
    'components/molecules/TypedRole/TypedRole.tsx',
    'components/molecules/TypedRole/TypedRole.types.ts',
    'components/molecules/TypedRole/TypedRole.module.scss',
    'hooks/useTypingEffect.ts',
  ] },
  button: { name: 'MagneticButton', files: [
    'components/atoms/MagneticButton/MagneticButton.tsx',
    'components/atoms/MagneticButton/MagneticButton.types.ts',
    'components/atoms/MagneticButton/MagneticButton.module.scss',
  ] },
  stats: { name: 'HeroStats', files: [
    'components/organisms/HeroStats/HeroStats.tsx',
    'components/organisms/HeroStats/HeroStats.types.ts',
    'components/organisms/HeroStats/HeroStats.module.scss',
    'components/molecules/StatCard/StatCard.tsx',
    'components/molecules/StatCard/StatCard.module.scss',
    'components/atoms/StatValue/StatValue.tsx',
    'components/atoms/StatValue/StatValue.module.scss',
    'hooks/useCountUp.ts',
  ] },
  marquee: { name: 'TechMarquee', files: [
    'components/organisms/TechMarquee/TechMarquee.tsx',
    'components/organisms/TechMarquee/TechMarquee.types.ts',
    'components/organisms/TechMarquee/TechMarquee.module.scss',
    'components/atoms/MarqueeItem/MarqueeItem.tsx',
    'components/atoms/MarqueeItem/MarqueeItem.module.scss',
  ] },
  converter: { name: 'ConverterDemo', files: [
    'components/organisms/ConverterDemo/ConverterDemo.tsx',
    'components/organisms/ConverterDemo/ConverterDemo.types.ts',
    'components/organisms/ConverterDemo/ConverterDemo.module.scss',
    'components/molecules/WindowBar/WindowBar.tsx',
    'components/molecules/WindowBar/WindowBar.module.scss',
    'components/molecules/StepNav/StepNav.tsx',
    'components/molecules/StepNav/StepNav.module.scss',
    'components/atoms/CodeTab/CodeTab.tsx',
    'components/atoms/CodeTab/CodeTab.module.scss',
    'components/atoms/IconPreview/IconPreview.tsx',
    'components/atoms/IconPreview/IconPreview.module.scss',
    'content/snippets.ts',
    'lib/typeTo.ts',
    'lib/converterStory.ts',
  ] },
  svgforce: { name: 'SvgForceSection', files: [
    'components/organisms/SvgForceSection/SvgForceSection.tsx',
    'components/organisms/SvgForceSection/SvgForceSection.types.ts',
    'components/organisms/SvgForceSection/SvgForceSection.module.scss',
    'components/atoms/CheckItem/CheckItem.tsx',
    'components/atoms/CheckItem/CheckItem.module.scss',
    'components/molecules/ChipList/ChipList.tsx',
    'components/molecules/ChipList/ChipList.module.scss',
    'components/atoms/TechChip/TechChip.tsx',
    'components/atoms/TechChip/TechChip.module.scss',
  ] },
  work: { name: 'WorkSection', files: [
    'components/organisms/WorkSection/WorkSection.tsx',
    'components/organisms/WorkSection/WorkSection.types.ts',
    'components/organisms/WorkSection/WorkSection.module.scss',
    'components/molecules/SectionHead/SectionHead.tsx',
    'components/molecules/SectionHead/SectionHead.module.scss',
    'components/molecules/EarlierJob/EarlierJob.tsx',
    'components/molecules/EarlierJob/EarlierJob.module.scss',
    'content/en.ts',
  ] },
  card: { name: 'ProjectCard', files: [
    'components/molecules/ProjectCard/ProjectCard.tsx',
    'components/molecules/ProjectCard/ProjectCard.types.ts',
    'components/molecules/ProjectCard/ProjectCard.module.scss',
    'components/atoms/PeriodLabel/PeriodLabel.tsx',
    'components/atoms/PeriodLabel/PeriodLabel.module.scss',
    'components/atoms/TechChip/TechChip.tsx',
    'components/atoms/TechChip/TechChip.module.scss',
    'hooks/useTilt.ts',
  ] },
  ticker: { name: 'LiveTicker', files: [
    'components/organisms/LiveTicker/LiveTicker.tsx',
    'components/organisms/LiveTicker/LiveTicker.types.ts',
    'components/organisms/LiveTicker/LiveTicker.module.scss',
    'components/molecules/TickerRow/TickerRow.tsx',
    'components/molecules/TickerRow/TickerRow.module.scss',
    'components/atoms/PriceChange/PriceChange.tsx',
    'components/atoms/PriceChange/PriceChange.module.scss',
    'components/atoms/SparkLine/SparkLine.tsx',
    'components/atoms/SparkLine/SparkLine.module.scss',
  ] },
  skills: { name: 'SkillsSection', files: [
    'components/organisms/SkillsSection/SkillsSection.tsx',
    'components/organisms/SkillsSection/SkillsSection.types.ts',
    'components/organisms/SkillsSection/SkillsSection.module.scss',
    'components/molecules/SkillCard/SkillCard.tsx',
    'components/molecules/SkillCard/SkillCard.module.scss',
    'components/atoms/CodeTag/CodeTag.tsx',
    'components/atoms/CodeTag/CodeTag.module.scss',
    'components/atoms/TechChip/TechChip.tsx',
    'components/atoms/TechChip/TechChip.module.scss',
  ] },
  contact: { name: 'ContactSection', files: [
    'components/organisms/ContactSection/ContactSection.tsx',
    'components/organisms/ContactSection/ContactSection.types.ts',
    'components/organisms/ContactSection/ContactSection.module.scss',
    'components/molecules/ContactCard/ContactCard.tsx',
    'components/molecules/ContactCard/ContactCard.module.scss',
    'components/molecules/CopyButton/CopyButton.tsx',
    'components/atoms/MiniButton/MiniButton.tsx',
    'components/atoms/MiniButton/MiniButton.module.scss',
    'components/atoms/AppIcon/AppIcon.tsx',
    'content/contacts.ts',
    'content/cv.ts',
  ] },
  footer: { name: 'SiteFooter', files: [
    'components/organisms/SiteFooter/SiteFooter.tsx',
    'components/organisms/SiteFooter/SiteFooter.types.ts',
    'components/organisms/SiteFooter/SiteFooter.module.scss',
    'components/molecules/FooterColumn/FooterColumn.tsx',
    'components/molecules/FooterColumn/FooterColumn.module.scss',
    'components/molecules/SocialLink/SocialLink.tsx',
    'components/molecules/SocialLink/SocialLink.module.scss',
    'components/atoms/AppIcon/AppIcon.tsx',
    'content/contacts.ts',
  ] },
  inspect: { name: 'InspectPanel', files: [
    'components/organisms/InspectPanel/InspectPanel.tsx',
    'components/organisms/InspectPanel/InspectPanel.types.ts',
    'components/organisms/InspectPanel/InspectPanel.module.scss',
    'components/molecules/WindowControls/WindowControls.tsx',
    'components/molecules/WindowControls/WindowControls.module.scss',
    'components/atoms/WindowButton/WindowButton.tsx',
    'components/atoms/WindowButton/WindowButton.module.scss',
    'components/molecules/FileTab/FileTab.tsx',
    'components/molecules/FileTab/FileTab.module.scss',
    'components/molecules/CodeView/CodeView.tsx',
    'components/molecules/CodeView/CodeView.module.scss',
    'components/atoms/BlockOutline/BlockOutline.tsx',
    'components/atoms/BlockOutline/BlockOutline.module.scss',
    'inspect/registry.ts',
    'app/source/[...file]/route.ts',
    'hooks/useInspect.ts',
    'lib/inspectStore.ts',
  ] },
};

/** Every file Inspect mode can show. */
export const FILES = [...new Set(Object.values(blocks).flatMap((b) => b!.files))];

const cache = new Map<string, Promise<string>>();

const download = async (file: string) => {
  const res = await fetch(`/source/${encodeURI(file)}`);
  return res.ok ? (await res.text()).trimEnd() : `// ${file} is not available (${res.status})`;
};

/** The text of one source file, downloaded once. */
export function loadSource(file: string) {
  let text = cache.get(file);
  if (!text) {
    text = download(file).catch(() => {
      cache.delete(file); // offline: the next click tries again
      return `// could not load ${file}`;
    });
    cache.set(file, text);
  }
  return text;
}
