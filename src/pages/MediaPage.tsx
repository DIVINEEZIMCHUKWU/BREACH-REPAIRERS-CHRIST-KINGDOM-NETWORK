import { useState } from 'react';
import { Facebook, Play, Youtube } from 'lucide-react';
import {
  MINISTRY_VIDEOS,
  PAGE_HERO_IMAGES,
  SOCIAL_LINKS,
  WILLIAM_OPARA_SOCIALS,
} from '../config/assets';
import { MEDIA_DIVISIONS } from '../data/ministryData';
import type { VideoAsset } from '../types/ministry';
import { PageHero, Reveal, SectionHeading } from '../components/ui/MotionPrimitives';
import { SmartImage } from '../components/ui/SmartImage';
import { EmbeddedVideoPlayer, VideoPlayerModal } from '../components/media/VideoPlayerModal';
import {
  InstagramIcon,
  TelegramIcon,
  TikTokIcon,
  XSocialIcon,
} from '../components/ui/SocialIcons';

export function MediaPage() {
  const [featuredVideo, setFeaturedVideo] = useState<VideoAsset>(MINISTRY_VIDEOS[0]);
  const [modalVideo, setModalVideo] = useState<VideoAsset | null>(null);

  return (
    <div className="bg-white">
      <PageHero
        kicker="Christ Kingdom Media"
        title="Media Centre & Digital Outreach"
        subtitle="Discipling the nations through CK-Library, CK-Social Nets, CK-TV, CK-Publication, CK-Music, CK-Theatre, and CK-Studios."
        imageUrl={PAGE_HERO_IMAGES.media}
        imageAlt="Christ Kingdom Media Centre"
      />

      {/* Sticky Sub-navigation */}
      <div className="sticky top-[60px] sm:top-[64px] z-30 bg-[#0C2E73]/96 backdrop-blur-lg border-b border-white/20 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center gap-5 sm:gap-6 py-3 text-xs font-medium text-white whitespace-nowrap">
          {MEDIA_DIVISIONS.map((div) => (
            <a key={div.id} href={`#${div.id}`} className="hover:text-white transition-colors shrink-0">
              {div.title}
            </a>
          ))}
        </div>
      </div>

      {/* CK-TV Embedded Video Broadcast Gallery */}
      <section id="tv" className="py-16 md:py-26 royal-double-bg text-white border-y border-[#F5C518]/35 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="CK-TV"
              title="Watch Official Ministry Broadcasts"
              subtitle="All six supplied broadcasts play directly inside BRCKN.ORG in full preview with full-screen support."
              theme="dark"
            />
          </Reveal>

          <div className="mt-10 glass-panel-dark rounded-3xl p-4 sm:p-6">
            <EmbeddedVideoPlayer video={featuredVideo} />
            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white">
                  Now Selected · Broadcast 0{featuredVideo.index}
                </p>
                <h3 className="text-xl font-bold text-white mt-1">{featuredVideo.title}</h3>
                <p className="text-sm text-white/85 mt-1">{featuredVideo.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setModalVideo(featuredVideo)}
                className="glass-btn-gold rounded-full px-5 py-2.5 text-xs shrink-0 min-h-[42px]"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Open Full-View Player
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MINISTRY_VIDEOS.map((video) => {
              const isSelected = featuredVideo.id === video.id;
              return (
                <article
                  key={video.id}
                  className={`glass-card-dark rounded-2xl overflow-hidden flex flex-col ${
                    isSelected ? 'ring-2 ring-[#F5C518]' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setFeaturedVideo(video)}
                    className="group relative aspect-video w-full overflow-hidden text-left"
                    aria-label={`Select ${video.title}`}
                  >
                    <SmartImage
                      src={video.posterUrl}
                      alt={video.title}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#0C2E73]/38 group-hover:bg-[#0C2E73]/20 transition-colors flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-[#0C2E73] group-hover:bg-[#0C2E73] border-2 border-white shadow-lg flex items-center justify-center transition-all group-hover:scale-110">
                        <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                      </span>
                    </div>
                  </button>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.18em] uppercase text-white tabular-nums">
                        {video.category} · 0{video.index}
                      </p>
                      <h4 className="text-base font-bold text-white mt-1">{video.title}</h4>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setFeaturedVideo(video)}
                        className="glass-btn rounded-lg px-3.5 py-2 text-xs font-medium flex-1 min-h-[40px]"
                      >
                        {isSelected ? 'Selected' : 'Load Player'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalVideo(video)}
                        className="glass-btn-gold rounded-lg px-3.5 py-2 text-xs min-h-[40px]"
                      >
                        Watch Now
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CK-Social Nets: Church + Revivalist William Opara */}
      <section id="social" className="py-16 md:py-24 bg-[#EEF2F9]/50 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-14">
          <div>
            <SectionHeading
              kicker="CK-Social Nets"
              title="Official BRCKN Church Channels"
              subtitle="Follow and connect with Breach Repairers Christ Kingdom Network across our verified official handles."
            />
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { label: 'YouTube', handle: '@brcknglobal', href: SOCIAL_LINKS.youtube, Icon: Youtube },
                { label: 'Telegram', handle: 't.me/brcknglobal', href: SOCIAL_LINKS.telegram, Icon: TelegramIcon },
                { label: 'X', handle: '@brcknglobal', href: SOCIAL_LINKS.x, Icon: XSocialIcon },
                { label: 'Facebook', handle: 'facebook.com/brcknglobal', href: SOCIAL_LINKS.facebook, Icon: Facebook },
              ].map(({ label, handle, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card-light rounded-2xl p-6 flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0C2E73] to-[#092256] border border-white/30 text-white flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-base font-bold text-[#0C2E73] group-hover:text-[#0C2E73]">
                      {label}
                    </p>
                    <p className="text-xs text-[#4B5563] truncate">{handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading
              kicker="Leadership Channels"
              title="Revivalist William Opara"
              subtitle="Official social media pages of Revivalist William Opara."
            />
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { label: 'X', handle: '@william_opara', href: WILLIAM_OPARA_SOCIALS.x, Icon: XSocialIcon },
                { label: 'TikTok', handle: '@williamopara613', href: WILLIAM_OPARA_SOCIALS.tiktok, Icon: TikTokIcon },
                { label: 'Instagram', handle: '@revivalistwilliamopara', href: WILLIAM_OPARA_SOCIALS.instagram, Icon: InstagramIcon },
                { label: 'Facebook', handle: 'revivalistwilliamopara', href: WILLIAM_OPARA_SOCIALS.facebook, Icon: Facebook },
              ].map(({ label, handle, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card-light rounded-2xl p-6 flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#0C2E73] text-white flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-base font-bold text-[#0C2E73] group-hover:text-[#0C2E73]">
                      {label}
                    </p>
                    <p className="text-xs text-[#4B5563] truncate">{handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Remaining Media Divisions */}
      <section className="py-16 md:py-26 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHeading
            kicker="Media Arms"
            title="Publishing, Music, Theatre & Studios"
            subtitle="Each division is structured to receive official catalogues, audio recordings, publications, and creative productions as supplied."
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MEDIA_DIVISIONS.filter((d) => d.id !== 'tv' && d.id !== 'social').map((div) => (
              <article
                id={div.id}
                key={div.id}
                className="glass-card-light rounded-2xl p-8 scroll-mt-28 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5B2CA0]">
                    {div.code}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-[#0C2E73]">{div.title}</h3>
                  <div className="gold-hairline-left my-4 max-w-[90px]" />
                  <p className="text-sm leading-relaxed text-[#334155]">{div.summary}</p>
                </div>
                <p className="mt-6 text-xs text-[#4B5563]">
                  Official resources awaiting publication
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <VideoPlayerModal video={modalVideo} onClose={() => setModalVideo(null)} />
    </div>
  );
}
