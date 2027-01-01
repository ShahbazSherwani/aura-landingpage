"use client";
import {useEffect, useRef, useState, type KeyboardEvent} from "react";
import {ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, X} from "lucide-react";
import {Card} from "@/components/custom/Card";
import {SectionPill} from "@/components/custom/SectionPill";
import {Button} from "@/components/ui/button";
import SpecularButton from "@/components/reactbits/SpecularButton";
import {fundingPercentage, formatStoryAmount, safeStoryMediaUrl, type SuccessStory} from "@/lib/success-stories";
import {TestimonialVideo} from "./TestimonialVideo";
import carouselStyles from "../CampaignCarousel.module.css";
import styles from "./SuccessStories.module.css";

function Country({story}: {story: SuccessStory}) {
  return <span className={styles.country}>{story.countryCode === "BD" && <svg width="23" height="14" viewBox="0 0 23 14" aria-hidden="true"><rect width="23" height="14" rx="1" fill="#006a4e"/><circle cx="10" cy="7" r="4" fill="#f42a41"/></svg>}{story.country}</span>;
}
function Funding({story}: {story: SuccessStory}) {
  const percent = fundingPercentage(story);
  return <div className={styles.funding}>
    <dl className={styles.fundingNumbers}>
      <div><dt>Funding Target</dt><dd>{formatStoryAmount(story.fundingTarget, story.currency)}</dd></div>
      <div><dt>Amount Funded</dt><dd>{formatStoryAmount(story.fundedAmount, story.currency)}</dd></div>
    </dl>
    <div className={styles.progress} role="progressbar" aria-label={story.campaignTitle + " funding progress"} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
      <span style={{width: percent + "%"}} />
    </div>
    <div className={styles.progressCaption}><strong>{percent.toFixed(0)}% Funded</strong><span>Remaining: {formatStoryAmount(Math.max(0, story.fundingTarget - story.fundedAmount), story.currency)}</span></div>
  </div>;
}
function Status() {
  return <span className={styles.status}><CheckCircle2 className="size-4" aria-hidden="true"/>Successfully Funded</span>;
}
function Transcript({story, full=false}: {story: SuccessStory; full?: boolean}) {
  const [language,setLanguage] = useState<"en" | "bn">("en");
  const paragraphs = language === "en" ? story.englishTestimonial : story.bengaliTestimonial;
  return <div className={styles.transcript}>
    <div className={styles.language} role="group" aria-label="Testimonial language">
      <button type="button" aria-pressed={language==="en"} onClick={()=>setLanguage("en")}>English</button>
      <span aria-hidden="true">|</span>
      <button type="button" lang="bn" aria-pressed={language==="bn"} onClick={()=>setLanguage("bn")}>বাংলা</button>
    </div>
    <p className={styles.disclosure}>Borrower testimonial</p>
    <blockquote lang={language} className={language==="bn" ? styles.bengali : undefined}>
      {(full ? paragraphs : paragraphs.slice(1,2)).map((paragraph,i)=><p key={i}>{paragraph}</p>)}
    </blockquote>
    {!full && <p className={styles.borrower}>— {story.borrowerName}</p>}
  </div>;
}
function FullStory({story,onClose}: {story: SuccessStory; onClose:()=>void}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const dialog=ref.current,previous=document.activeElement as HTMLElement | null,overflow=document.body.style.overflow;
    if(!dialog)return;
    dialog.showModal();document.body.style.overflow="hidden";
    dialog.querySelector<HTMLButtonElement>('button[aria-label="Close full story"]')?.focus();
    return()=>{dialog.close();document.body.style.overflow=overflow;previous?.focus();};
  },[]);
  return <dialog ref={ref} className={styles.dialog} aria-labelledby="success-story-title" data-lenis-prevent
    onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
    <div className={styles.dialogContent}>
      <div className={styles.dialogTop}><SectionPill label="Success story" /><Button variant="outline" size="icon" aria-label="Close full story" className={styles.close} onClick={onClose}><X aria-hidden="true"/></Button></div>
      <div className={styles.badges}><Status/><Country story={story}/></div>
      <h2 id="success-story-title">{story.campaignTitle}</h2>
      <p>{story.description}</p>
      <Funding story={story}/>
      <h3>Borrower information</h3><p>{story.borrowerName} · {story.businessName} · {story.country}</p><p className={styles.secondary}>{story.businessCategory} · {story.industry}</p>
      <h3>Business expansion objectives</h3><ul className={styles.objectives}>{story.expansionObjectives.map(objective=><li key={objective}>{objective}</li>)}</ul>
      {safeStoryMediaUrl(story.videoUrl) && <h3>A Message from Our Borrower</h3>}<TestimonialVideo story={story}/><Transcript story={story} full/>
    </div>
  </dialog>;
}
export function SuccessStoriesClient({stories}: {stories: readonly SuccessStory[]}) {
  const trackRef=useRef<HTMLUListElement>(null);
  const [edges,setEdges]=useState({start:true,end:false});
  const [selected,setSelected]=useState<SuccessStory | null>(null);
  const multiple=stories.length>1;
  useEffect(()=>{
    const track=trackRef.current;if(!track||!multiple)return;
    const update=()=>setEdges({start:track.scrollLeft<=1,end:track.scrollLeft+track.clientWidth>=track.scrollWidth-1});
    const observer=new ResizeObserver(update);observer.observe(track);track.addEventListener("scroll",update,{passive:true});update();
    return()=>{observer.disconnect();track.removeEventListener("scroll",update);};
  },[multiple]);
  function navigate(direction:number) {
    const track=trackRef.current;if(!track)return;
    const slides=Array.from(track.children) as HTMLElement[];
    const current=slides.reduce((best,slide,i)=>Math.abs(slide.offsetLeft-track.scrollLeft)<Math.abs(slides[best].offsetLeft-track.scrollLeft)?i:best,0);
    const next=slides[Math.max(0,Math.min(slides.length-1,current+direction))];
    track.scrollTo({left:next.offsetLeft,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  function keydown(e:KeyboardEvent<HTMLUListElement>) {
    if(e.target===e.currentTarget && ["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();navigate(e.key==="ArrowLeft"?-1:1);}
  }
  if(!stories.length)return null;
  return <section id="success-stories" aria-labelledby="success-stories-heading" className="relative w-full scroll-mt-28 bg-background py-20 sm:py-28">
    <div className="container-px mx-auto max-w-350">
      <div className="flex flex-col items-center gap-4 text-center"><SectionPill label="SUCCESS STORIES" className={styles.eyebrow}/><h2 id="success-stories-heading">Funding Businesses. Transforming Lives.</h2><p className="max-w-3xl">Discover how Aurora XP can help entrepreneurs access capital, expand their businesses and unlock new opportunities.</p></div>
      {multiple&&<div className={styles.controls}><Button variant="outline" size="icon" aria-controls="success-stories-track" aria-label="Previous success story" disabled={edges.start} onClick={()=>navigate(-1)} className={styles.arrow}><ChevronLeft aria-hidden="true"/></Button><Button variant="outline" size="icon" aria-controls="success-stories-track" aria-label="Next success story" disabled={edges.end} onClick={()=>navigate(1)} className={styles.arrow}><ChevronRight aria-hidden="true"/></Button></div>}
      <ul id="success-stories-track" ref={trackRef} className={multiple ? carouselStyles.track+" "+styles.track+" faq-topic-scrollbar" : styles.single} tabIndex={multiple?0:undefined} aria-label="Borrower success stories" aria-roledescription={multiple?"carousel":undefined} onKeyDown={keydown} data-lenis-prevent={multiple?true:undefined}>
        {stories.map(story=><li key={story.id} className={styles.slide}>
          <Card className={styles.featured}><div className={styles.columns}>
            <div className={styles.mediaColumn}><TestimonialVideo story={story}/><Transcript story={story}/></div>
            <div className={styles.information}>
              <div className={styles.badges}><Status/><Country story={story}/></div>
              <h3>{story.campaignTitle}</h3><p className={styles.description}>{story.description}</p>
              <div><span className={styles.amountLabel}>Amount Funded</span><div className={styles.amount}>{formatStoryAmount(story.fundedAmount,story.currency)}</div></div>
              <Funding story={story}/>
              <div className={styles.identity}><strong>{story.borrowerName}</strong><span>{story.businessCategory}</span><span>{story.industry}</span></div>
              <SpecularButton variant="primary" className={styles.storyButton} onClick={()=>setSelected(story)}>Read Full Story <ArrowUpRight className="ml-1 inline size-4" aria-hidden="true"/></SpecularButton>
            </div>
          </div></Card>
        </li>)}
      </ul>
      {selected&&<FullStory key={selected.id} story={selected} onClose={()=>setSelected(null)}/>}
    </div>
  </section>;
}
