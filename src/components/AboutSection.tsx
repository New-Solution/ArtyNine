/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * About — public, no sign-in, also reachable as `?page=about` (see
 * src/utils/infoPages.ts). The story, the studio's services, and a way into
 * the workshops.
 *
 * Laid out after the old artybooking.com About page: overlapping photos on
 * one side, the story on the other. Logical properties only, so it mirrors in
 * Arabic without branching.
 */

import React from 'react';
import { PhotoStrip } from './site/PhotoStrip';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { ScrollReveal } from './ui/ScrollReveal';
import { Scribble } from './ui/AboutArtyTeaser';

const img = (path: string) => `${import.meta.env.BASE_URL}images/${path}`;

/* The youngest age for painting and pottery classes, confirmed by the
   client. Used in "Our Promise" in both languages. */
const CLASS_MIN_AGE = 7;

const rise = (delay = 0) => ({
  once: true as const,
  viewOptions: { once: true, amount: 0.25 },
  transition: { delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  variants: { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }
});

/**
 * The same rise for a whole tall section. It fires when 15% is on screen
 * rather than 25%: on a phone a section can be taller than the screen, and a
 * higher threshold would hold it invisible for too long. Each section plays
 * once; ScrollReveal renders it plainly under reduced motion.
 */
const sectionRise = () => ({ ...rise(0), viewOptions: { once: true, amount: 0.15 } });

/** The café's own photographs for the "From the studio" strip. */
const STUDIO_PHOTOS: { file: string; en: string; ar: string }[] = [
  { file: 'studio-01.jpg', en: 'Underglaze bottles beside a wall of fired colour test tiles', ar: 'زجاجات ألوان بجانب جدار من بلاطات اختبار الألوان المحروقة' },
  { file: 'studio-02.jpg', en: 'Hands trimming a terracotta pot on the wheel', ar: 'يدان تشذّبان إناءً فخاريًا على العجلة' },
  { file: 'studio-03.jpg', en: 'Throwing a bowl on the potter’s wheel', ar: 'تشكيل وعاء على عجلة الفخار' },
  { file: 'studio-04.jpg', en: 'Paint-covered studio tables under handmade ceramic lamps', ar: 'طاولات الاستوديو الملوّنة تحت مصابيح خزفية مصنوعة يدويًا' },
  { file: 'studio-05.jpg', en: 'A studio wall hung with students’ paintings', ar: 'جدار في الاستوديو تزيّنه لوحات المشاركين' },
  { file: 'studio-06.jpg', en: 'Shelves of glazed cups and bowls made by students', ar: 'رفوف من الأكواب والأوعية المزجّجة من صنع المشاركين' },
  { file: 'studio-07.jpg', en: 'A hand reaching for brushes in a handmade cup', ar: 'يد تمتد إلى فُرش في كوب مصنوع يدويًا' },
  { file: 'studio-08.jpg', en: 'An artist holding a loaded paint palette', ar: 'فنان يحمل لوحة ألوان مليئة' },
  { file: 'studio-09.jpg', en: 'Shaping a cylinder with a rib tool at the wheel', ar: 'تشكيل أسطوانة بأداة التسوية على العجلة' },
  { file: 'studio-10.jpg', en: 'A visitor looking at the portrait wall', ar: 'زائر يتأمل جدار اللوحات' },
  { file: 'studio-11.jpg', en: 'A pot spinning on the wheel, seen from above', ar: 'إناء يدور على العجلة من الأعلى' },
  { file: 'studio-12.jpg', en: 'The pottery room mid-session, trays of thrown cups drying', ar: 'غرفة الفخار أثناء الورشة وصواني الأكواب تجف' }
];

/* "Our Services" — the client's own list, word for word, in their order.
   Six groups, 30 services. Don't reword, shorten or reorder without the
   client. */
type Line = { en: string; ar: string };
const SERVICE_GROUPS: (Line & { items: Line[] })[] = [
  {
    en: 'Painting Activities', ar: 'أنشطة التلوين',
    items: [
      { en: 'Canvas Painting', ar: 'التلوين على الكانفس' },
      { en: 'Keychain Painting', ar: 'تلوين الميداليات' },
      { en: 'Mirror Painting', ar: 'تلوين المرايات' },
      { en: 'Frame Painting', ar: 'تلوين الفريمات' },
      { en: 'Tote Bag Painting', ar: 'تلوين التوت باق' },
      { en: 'T-Shirt Painting', ar: 'تلوين التيشيرتات' },
      { en: 'Tray Painting', ar: 'تلوين التباسي' },
      { en: 'Ready-to-Paint Pottery', ar: 'فخارات جاهزة للتلوين' },
      { en: 'Puzzle Painting', ar: 'تلوين البزل' },
      { en: 'Mosaic Art', ar: 'الموزاييك' }
    ]
  },
  {
    en: 'Pottery Services', ar: 'خدمات الفخار',
    items: [
      { en: 'Pottery Class With Instructor', ar: 'كلاس فخار مع مدرب' },
      { en: 'Pottery Class Without Instructor', ar: 'كلاس فخار بدون مدرب' },
      { en: 'Pottery Courses', ar: 'كورسات تعليم الفخار' },
      { en: 'Extra Clay', ar: 'إكسترا كلاي' },
      { en: 'Pottery Colors', ar: 'ألوان الفخار' },
      { en: 'Custom Pottery Orders', ar: 'طلبات الفخار حسب التصميم' },
      { en: 'Pottery Firing', ar: 'حرق الفخار' },
      { en: 'Pottery Firing & Glazing', ar: 'حرق الفخار مع القليز' },
      { en: 'Air-Dry Clay', ar: 'الفخار الهوائي' }
    ]
  },
  {
    en: 'Art Courses', ar: 'كورسات الرسم',
    items: [
      { en: 'Oil Painting Course', ar: 'كورس تعليم الرسم بالألوان الزيتية' }
    ]
  },
  {
    en: 'Celebrations & Gifts', ar: 'الاحتفالات والهدايا',
    items: [
      { en: 'Celebrations & Parties', ar: 'الاحتفالات' },
      { en: 'Gift Cards', ar: 'قفت كارد' },
      { en: 'Gift Wrapping', ar: 'تغليف الهدايا' }
    ]
  },
  {
    en: 'Events & Bookings', ar: 'الفعاليات والحجوزات',
    items: [
      { en: 'Seasonal Events', ar: 'فعاليات موسمية' },
      { en: 'Corporate Bookings', ar: 'حجوزات الشركات' },
      { en: 'School Trips', ar: 'رحلات المدارس' },
      { en: 'Space Rental', ar: 'استئجار المساحة' },
      { en: 'Workshops', ar: 'ورش عمل' }
    ]
  },
  {
    en: 'Café', ar: 'الكافيه',
    items: [
      { en: 'Beverages', ar: 'مشروبات' },
      { en: 'Desserts', ar: 'حلويات' }
    ]
  }
];

export const AboutSection: React.FC = () => {
  const { setCustomerTab, setWorkshopsInitialCategory } = useApp();
  const { t } = useLanguage();
  const studioPhotos = STUDIO_PHOTOS.map(p => ({ src: img(`hero/${p.file}`), alt: t(p.en, p.ar) }));

  const browseWorkshops = () => {
    setWorkshopsInitialCategory('All');
    setCustomerTab('workshops');
  };

  const services = SERVICE_GROUPS.map(group => ({
    title: t(group.en, group.ar),
    items: group.items.map(item => t(item.en, item.ar))
  }));

  return (
    <div className="animate-in fade-in duration-300">

      {/* STORY — photos on one side, words on the other. */}
      <section className="relative overflow-hidden bg-brand-cream py-14 md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -start-24 top-10 h-72 w-72 rounded-full bg-brand-sage-soft" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">

          {/* Overlapping photos. A fixed-ratio stage keeps the overlap the
              same at every width. */}
          <ScrollReveal {...rise(0)} className="relative mx-auto aspect-[1/1] w-full max-w-[540px]">
            <img
              src={img('hero/studio-04.jpg')}
              alt={t('Paint-covered studio tables under handmade ceramic lamps', 'طاولات الاستوديو الملوّنة تحت مصابيح خزفية مصنوعة يدويًا')}
              className="absolute start-0 top-0 h-[78%] w-[72%] rounded-[26px] object-cover shadow-card"
              loading="lazy"
              decoding="async"
            />
            <img
              src={img('hero/studio-02.jpg')}
              alt={t('Hands trimming a terracotta pot on the wheel', 'يدان تهذّبان إناءً فخاريًا على العجلة')}
              className="absolute bottom-0 end-0 h-[58%] w-[52%] rounded-[26px] border-[6px] border-brand-cream object-cover shadow-card"
              loading="lazy"
              decoding="async"
            />
            <img
              src={img('hero/studio-08.jpg')}
              alt={t('An artist holding a loaded paint palette', 'فنان يحمل لوحة ألوان')}
              className="absolute bottom-[6%] start-[8%] h-24 w-24 rounded-full border-[5px] border-brand-cream object-cover shadow-card sm:h-32 sm:w-32"
              loading="lazy"
              decoding="async"
            />
            <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" className="absolute end-[6%] top-[8%] h-12 w-12 text-brand-terracotta/70">
              <path d="M50 10c4 22 14 32 36 36-22 4-32 14-36 36-4-22-14-32-36-36 22-4 32-14 36-36Z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
            </svg>
          </ScrollReveal>

          {/* The story — one reveal for the whole block, a beat after the
              photos, rather than line by line. */}
          <ScrollReveal {...rise(0.08)} className="text-start">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-sage rtl:tracking-normal">
                {t('About Arty', 'عن آرتي')}
              </span>
            </div>

            <div>
              <h1 className="mt-3 font-display text-[36px] font-semibold leading-[1.1] text-brand-charcoal sm:text-5xl lg:text-[56px]">
                <span className="relative inline-block">
                  {t('It Was All A Dream…', 'بدأ كل شيء بحلم…')}
                  <Scribble className="absolute -bottom-3 start-0 h-3 w-2/3 text-brand-sage" />
                </span>
              </h1>
            </div>

            <div>
              <div className="mt-8 space-y-5 text-base leading-[1.8] text-brand-ink sm:text-[17px]">
                <p>
                  {t(
                    'Arty: your creative destination for art, expression and inspiration. We are an interactive art space offering hands-on workshops in pottery, painting and other crafts, all within a warm and welcoming environment that blends learning, fun and self-expression.',
                    'آرتي: وجهتك الإبداعية للفن والتعبير والإلهام. نحن مساحة فنية تفاعلية نقدّم ورشًا عملية في الفخار والرسم وحِرف يدوية أخرى، في أجواء دافئة ومرحِّبة تجمع بين التعلّم والمتعة والتعبير عن الذات.'
                  )}
                </p>
                <p>
                  {t(
                    'At Arty, we believe art is a powerful tool for healing, connection and self-discovery. Our experiences are designed for all ages, whether you’re an artist, a beginner, or simply looking for a peaceful and joyful moment.',
                    'نؤمن في آرتي بأن الفن وسيلة قوية للتعافي والتواصل واكتشاف الذات. صمّمنا تجاربنا لتناسب جميع الأعمار، سواء كنت فنانًا أو مبتدئًا أو تبحث ببساطة عن لحظة هادئة ومبهجة.'
                  )}
                </p>
                <p>
                  {t(
                    'We celebrate cultural heritage through modern creativity, giving our visitors the chance to create unique pieces and reconnect with the beauty of handmade art.',
                    'نحتفي بالتراث الثقافي من خلال إبداع عصري، ونمنح زوّارنا فرصة صنع قطع فريدة وإعادة التواصل مع جمال الفن المصنوع يدويًا.'
                  )}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* OUR PROMISE — the client's own words, in three parts. Three columns
          under a heavy top rule on wide screens, stacked on a phone: an
          editorial layout rather than identical icon cards. */}
      <section className="bg-brand-cream pb-16 md:pb-20">
        <ScrollReveal {...sectionRise()} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-start font-display text-[28px] font-semibold leading-tight text-brand-charcoal md:text-[34px]">
            {t('Our Promise', 'وعدنا')}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
            {[
              {
                title: t('Our Customers', 'عملاؤنا'),
                body: t(
                  `You don’t have to be an artist to visit us. We believe everyone has an artistic eye for something, and we’re here to help you find your inner artist. Our painting and pottery classes start from age ${CLASS_MIN_AGE}, and there’s no upper age limit.`,
                  `ما يحتاج تكون فنان عشان تزورنا. نؤمن إن كل شخص عنده عين فنية بمجال معين، وإحنا هنا نساعدك تكتشف الفنان اللي فيك. دروس الرسم والفخار عندنا من عمر ${CLASS_MIN_AGE} سنوات، ومهما كان عمرك.`
                )
              },
              {
                title: t('The Arty Family', 'عائلة آرتي'),
                body: t(
                  'Our team is carefully chosen to give you a fun, passionate and professional experience. Everyone on the team is skilled in painting, pottery, arts and crafts or coffee art. We’re more like a family.',
                  'فريقنا مختار بعناية عشان يقدم لك تجربة ممتعة وشغوفة واحترافية. كل الفريق متخصص في الرسم، الفخار، الفنون اليدوية أو فن القهوة. إحنا أقرب لعائلة.'
                )
              },
              {
                title: t('Our Goal', 'هدفنا'),
                body: t(
                  'To show our community that art is more than beautiful colours. It’s about being creative, connecting with each other and building a community: a therapeutic, judgement-free space.',
                  'نبي نوصل لمجتمعنا إن الفن أكثر من ألوان حلوة. الفن إبداع، وتواصل مع بعض، وبناء مجتمع، ومساحة علاجية خالية من الأحكام.'
                )
              }
            ].map(part => (
              <div key={part.title} className="border-t-2 border-brand-charcoal pt-5 text-start">
                <h3 className="font-display text-xl font-semibold text-brand-charcoal sm:text-2xl">{part.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.8] text-brand-ink sm:text-base">{part.body}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* FROM THE STUDIO — the café's own photographs on a slow moving strip. */}
      <section className="bg-brand-cream pb-16 md:pb-20" aria-label={t('From the studio', 'من الاستوديو')}>
        <ScrollReveal {...sectionRise()}>
          <PhotoStrip photos={studioPhotos} />
        </ScrollReveal>
      </section>

      {/* OUR SERVICES */}
      <section className="border-y border-brand-clay bg-brand-sand py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* An editorial list beside one tall photograph, not a grid of
              identical icon cards. Phone: the photo, then the list. */}
          <ScrollReveal {...sectionRise()} className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="text-start lg:col-span-5">
              <h2 className="font-display text-[28px] font-semibold leading-tight text-brand-charcoal md:text-[34px]">
                {t('Our Services', 'خدماتنا')}
              </h2>
              <div className="mt-6 lg:sticky lg:top-28">
                <img
                  src={img('hero/studio-11.jpg')}
                  alt={t('A pot spinning on the wheel, seen from above', 'إناء يدور على العجلة من الأعلى')}
                  className="aspect-[4/3] w-full rounded-xl object-cover lg:aspect-[4/5]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <ul className="border-t border-brand-clay lg:col-span-7 lg:mt-14">
              {/* One row per group: the group name, then its services. One
                  column on a phone so long names (especially in Arabic) never
                  squeeze; two columns from sm up so the long groups stay short. */}
              {services.map(group => (
                <li key={group.title} className="border-b border-brand-clay py-5 text-start sm:py-6">
                  <h3 className="font-display text-xl font-semibold text-brand-charcoal sm:text-2xl">{group.title}</h3>
                  <ul className="mt-2.5 grid grid-cols-1 gap-y-1.5 sm:grid-cols-2 sm:gap-x-8">
                    {group.items.map(item => (
                      <li key={item} className="text-[15px] leading-relaxed text-brand-ink">{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-brand-cream py-16 md:py-20">
        <ScrollReveal {...rise(0)} className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-semibold text-brand-charcoal md:text-[38px]">
            {t('Ready to get your hands messy?', 'مستعد تلوّث يديك بالفن؟')}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-brand-ink">
            {t('Pick a workshop and book your seat in a few taps.', 'اختر ورشة واحجز مقعدك بخطوات بسيطة.')}
          </p>
          <button
            type="button"
            onClick={browseWorkshops}
            className="pill-btn pill-btn-primary mt-8 w-full px-7 py-4 text-base shadow-button sm:w-auto"
          >
            <span>{t('Browse Workshops', 'تصفح الورش')}</span>
            <span className="pill-btn-arrow" aria-hidden="true"><ArrowRight className="h-4 w-4 flip-rtl" /></span>
          </button>
        </ScrollReveal>
      </section>
    </div>
  );
};
