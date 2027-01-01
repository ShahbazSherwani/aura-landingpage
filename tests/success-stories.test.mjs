import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {demoStoriesAllowed,visibleSuccessStories,fundingPercentage,formatStoryAmount,safeStoryMediaUrl} from "../lib/success-stories.ts";
import {successStories} from "../data/success-stories.ts";
const published=successStories[0],demo={...published,publicationStatus:"draft"},local={NODE_ENV:"development",DEMO_SUCCESS_STORIES_ENABLED:"true"};
test("demo requires an explicit local or protected-preview environment, never a query string",()=>{
  assert.equal(demoStoriesAllowed(local,"localhost"),true);
  assert.equal(demoStoriesAllowed({...local,DEMO_SUCCESS_STORIES_ENABLED:"false"},"localhost"),false);
  assert.equal(demoStoriesAllowed({NODE_ENV:"development"},"localhost"),false);
  assert.equal(demoStoriesAllowed(local,"public.example.com"),false);
  assert.equal(demoStoriesAllowed({...local,NODE_ENV:"production"},"localhost"),false);
  assert.equal(demoStoriesAllowed({...local,VERCEL_ENV:"production"},"www.auroraxp.io"),false);
  const preview={NODE_ENV:"production",VERCEL_ENV:"preview",DEMO_SUCCESS_STORIES_ENABLED:"true"};
  assert.equal(demoStoriesAllowed(preview,"internal.vercel.app"),false);
  assert.equal(demoStoriesAllowed({...preview,DEMO_SUCCESS_STORIES_ACCESS_PROTECTED:"true"},"internal.vercel.app"),true);
  assert.equal(demoStoriesAllowed({...preview,DEMO_SUCCESS_STORIES_ACCESS_PROTECTED:"true"},"www.auroraxp.io"),false);
});
test("only genuinely approved and completed real stories publish when demos are off",()=>{
  const env={NODE_ENV:"production"};
  assert.deepEqual(visibleSuccessStories([demo],env),[]);
  const verified={...demo,id:"verified-fixture",isDemo:false,verificationStatus:"verified",borrowerConsentStatus:"approved",testimonialApprovalStatus:"approved",mediaApprovalStatus:"approved"};
  assert.equal(visibleSuccessStories([demo,verified],env).length,1);
  for(const change of [{borrowerConsentStatus:"pending"},{verificationStatus:"pending"},{testimonialApprovalStatus:"pending"},{fundedAmount:499999},{fundingStatus:"pending"},{englishTestimonial:[]},{borrowerImage:"/approved.jpg",mediaApprovalStatus:"pending"}])assert.equal(visibleSuccessStories([{...verified,...change}],env).length,0);
  assert.equal(visibleSuccessStories([demo],local,"localhost")[0].isDemo,true);
});
test("explicitly published campaign is visible on Vercel production without preview flags",()=>{
  const env={NODE_ENV:"production",VERCEL_ENV:"production",DEMO_SUCCESS_STORIES_ENABLED:"false"};
  assert.equal(visibleSuccessStories(successStories,env,"www.auroraxp.io")[0],published);
  assert.equal(visibleSuccessStories(successStories,{}, "auroraxp.io")[0],published);
  assert.deepEqual(visibleSuccessStories([demo],env,"www.auroraxp.io"),[]);
  assert.deepEqual(visibleSuccessStories([{...published,fundedAmount:1}],env),[]);
  assert.equal(published.verificationStatus,"demo");
  assert.equal(published.borrowerConsentStatus,"demo");
});
test("AP totals and completion come from one non-mutated fixture",()=>{
  const before=JSON.stringify(successStories);
  assert.equal(fundingPercentage(demo),100);
  assert.equal(formatStoryAmount(demo.fundingTarget,demo.currency),"AP 500,000");
  assert.equal(formatStoryAmount(demo.fundedAmount,demo.currency),"AP 500,000");
  assert.equal(demo.fundingTarget-demo.fundedAmount,0);
  assert.equal(fundingPercentage({fundingTarget:0,fundedAmount:1}),0);
  assert.equal(fundingPercentage({fundingTarget:500000,fundedAmount:125000}),25);
  visibleSuccessStories(successStories,local,"localhost");
  assert.equal(JSON.stringify(successStories),before);
  assert.equal(demo.videoUrl,null);assert.equal(demo.borrowerImage,null);
  assert.match(demo.bengaliTestimonial.join(" "),/আসসালামু আলাইকুম!/);
  assert.match(demo.bengaliTestimonial.join(" "),/৫০০,০০০ অরোরা পয়েন্ট/);
});
test("media supports local MP4/WebM and approved HTTPS files while rejecting executable and mixed URLs",()=>{
  for(const url of ["/testimonials/rakib.mp4","/testimonials/rakib.webm","https://approved.example/video.mp4"])assert.equal(safeStoryMediaUrl(url),url);
  for(const url of ["javascript:alert(1)","data:text/html,hello","//unapproved.example/a.mp4","http://unapproved.example/a.mp4",null])assert.equal(safeStoryMediaUrl(url),undefined);
});
test("home placement is directly after live campaigns; no financial integration or routes",async()=>{
  const source=await readFile(new URL("../app/page.tsx",import.meta.url),"utf8");
  assert.match(source,/<CampaignCarousel \/>\s*<SuccessStories \/>\s*<Whitepaper \/>/);
  for(const file of ["../components/sections/success-stories/SuccessStoriesClient.tsx","../components/sections/success-stories/TestimonialVideo.tsx","../data/success-stories.ts"]){
    const code=await readFile(new URL(file,import.meta.url),"utf8");
    assert.doesNotMatch(code,/supabase|firebase|fetch\(|authFetch|aura-vault-api|Invest Now/);
  }
});
