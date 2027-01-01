"use client";
import {useState} from "react";
import Image from "next/image";
import vaultImage from "@/app/assets/images/v1.png";
import {safeStoryMediaUrl, type SuccessStory} from "@/lib/success-stories";
import styles from "./SuccessStories.module.css";

export function TestimonialVideo({story}: {story: SuccessStory}) {
  const [failed, setFailed] = useState(false);
  const source = safeStoryMediaUrl(story.videoUrl);
  const thumbnail = safeStoryMediaUrl(story.videoThumbnail || story.borrowerImage);
  if (source) return <div className={styles.media}>
    <video key={source} controls playsInline preload="metadata" poster={thumbnail} crossOrigin="anonymous"
      aria-label={story.borrowerName + "'s borrower testimonial"} onError={()=>setFailed(true)}>
      <source src={source} />
      {safeStoryMediaUrl(story.englishSubtitles) && <track kind="subtitles" srcLang="en" label="English" src={safeStoryMediaUrl(story.englishSubtitles)} default />}
      {safeStoryMediaUrl(story.bengaliSubtitles) && <track kind="subtitles" srcLang="bn" label="বাংলা" src={safeStoryMediaUrl(story.bengaliSubtitles)} />}
      Your browser does not support video. The testimonial transcript is available below.
    </video>
    {failed && <p role="status" className={styles.mediaError}>The video is currently unavailable. Read the testimonial below.</p>}
  </div>;
  return <div className={styles.media} >
    {thumbnail ? <Image src={thumbnail} alt={story.borrowerName + " — approved testimonial thumbnail"} width={1280} height={720} unoptimized sizes="(min-width: 1024px) 55vw, 100vw" className={styles.thumbnail} /> :
      <div className={styles.placeholder}>
        <Image src={vaultImage} alt="Aurora XP gold vault chest" sizes="(min-width: 1024px) 400px, 70vw" className={styles.vault} />
      </div>}
  </div>;
}
