import { FeaturedEventCard } from "@/components/home/FeaturedEventCard";
import { HeroSlider } from "@/components/home/HeroSlider";
import { NewsSection } from "@/components/home/NewsSection";
import { getPublicNews } from "@/lib/supabase/news";
import { getPublicSchedules } from "@/lib/supabase/schedules";
import { getHomeHeroSettings, getHomeSlides, getSiteImageUrl } from "@/lib/supabase/site-settings";
import { getAnnouncedReviewWinners, getAnnouncedStampWinners, getApprovedScheduleReviews, getLinkedStampPrograms } from "@/lib/supabase/events";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [baseSchedules, hero, news, homeSlides] = await Promise.all([getPublicSchedules(), getHomeHeroSettings(), getPublicNews(), getHomeSlides()]);
  const slideUrls = homeSlides.map((slide) => getSiteImageUrl(slide.image_path)).filter((url): url is string => Boolean(url));
  const scheduleIds = baseSchedules.map((item) => item.id);
  const [reviews, reviewWinners, stampWinners, stampPrograms] = await Promise.all([getApprovedScheduleReviews(scheduleIds), getAnnouncedReviewWinners(scheduleIds), getAnnouncedStampWinners(scheduleIds), getLinkedStampPrograms(scheduleIds)]);
  const schedules = baseSchedules.map((item) => ({ ...item, reviews: reviews.filter((review) => review.schedule_id === item.id), reviewWinners: reviewWinners.filter((winner) => winner.schedule_id === item.id), stampWinners: stampWinners.filter((winner) => winner.schedule_id === item.id), stampProgram: stampPrograms.find((program) => program.schedule_id === item.id) ?? null }));
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  const upcomingSchedules = schedules.filter((item) => !item.isCancelled && item.date >= today);
  const featured = upcomingSchedules.find((item) => item.isFeatured) ?? upcomingSchedules[0];

  return (
    <>
      <HeroSlider slides={slideUrls} kicker={hero.kicker} title={hero.title} subtitle={hero.subtitle} />

      <div className="home-body">
      <section className="hero">
        <h2 className="home-pc-heading"><span>UPCOMING</span>다가오는 공연</h2>
        <div className="hero__top">
          <span className="hero__brand">아리모리앙상블</span>
          <span className="hero__ornament" aria-hidden="true"><i /><i /><i /></span>
        </div>

        <div className="hero__content">
          <p className="hero__kicker">{hero.kicker}</p>
          <h1 className="hero__title">
            {hero.title}
            <span>{hero.subtitle}</span>
          </h1>
        </div>

        <FeaturedEventCard schedule={featured ?? null} today={today} />
      </section>

      <NewsSection news={news} />
      </div>
    </>
  );
}
