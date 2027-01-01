import {headers} from "next/headers";
import {successStories} from "@/data/success-stories";
import {visibleSuccessStories} from "@/lib/success-stories";
import {SuccessStoriesClient} from "./success-stories/SuccessStoriesClient";

// Eligibility is resolved on the server. Excluded fixtures are never sent as props.
export async function SuccessStories() {
  let hostname="";
  if(process.env.DEMO_SUCCESS_STORIES_ENABLED === "true") {
    const host=(await headers()).get("host");
    try {hostname=new URL("https://"+host).hostname;} catch { /* fail closed */ }
  }
  const stories = visibleSuccessStories(successStories, process.env, hostname);
  return stories.length ? <SuccessStoriesClient stories={stories} /> : null;
}
