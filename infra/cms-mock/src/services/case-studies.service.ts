export interface CaseStudyData {
  jsonapi: {
    version: string;
    meta?: {
      links?: {
        self: {
          href: string;
        };
      };
    };
  };
  data: {
    type: string;
    id: string;
    attributes: {
      slug: string;
      title: string;
      client: string;
      industry: string;
      challenge: string;
      solution: string;
      results: {
        metric: string;
        improvement: string;
      }[];
      testimonial: {
        quote: string;
        author: string;
        position: string;
      };
      technologies: string[];
      projectDuration: string;
      created: string;
      changed: string;
      status: boolean;
    };
    links?: {
      self: {
        href: string;
      };
    };
  };
  links?: {
    self: {
      href: string;
    };
  };
}

export interface CaseStudiesListData {
  jsonapi: {
    version: string;
  };
  data: Array<{
    type: string;
    id: string;
    attributes: {
      slug: string;
      title: string;
      client: string;
      excerpt: string;
      created: string;
    };
    links: {
      self: {
        href: string;
      };
    };
  }>;
}

const caseStudiesData: Record<string, CaseStudyData["data"]["attributes"]> = {
  "eternal-scream-festival-ticket-meltdown": {
    slug: "eternal-scream-festival-ticket-meltdown",
    title: "How We Prevented 50,000 Metalheads From Destroying Their Laptops During Ticket Sales",
    client: "Eternal Scream Festival",
    industry: "Heavy Metal Music Events",
    challenge: "Eternal Scream Festival, the world's most brutal three-day metal extravaganza featuring headliners like Steel Thunder, Chaos Prophets, and Bob Fullford's Painkiller Project, was facing a catastrophic problem. Their ticket sales website would crash within 30 seconds of going live, leaving 50,000 enraged metalheads refreshing their browsers so violently that keyboard manufacturers reported a 400% spike in warranty claims. The festival's founder, Lars 'The Hammer' Thorenson, was receiving death threats written in Norse runes. With $4.7M in potential ticket revenue and the band contracts requiring a sold-out show, failure was not an option. The previous year's crash resulted in a three-hour riot outside the server farm, complete with improvised double-bass drum circles of rage.",
    solution: "We deployed a pre-rendering strategy so brutal it could survive a wall of death. Using SSG, we pre-rendered 10,000 ticket tier pages at build time, with each variation of VIP packages, pit access levels, and 'Meet & Destroy with the Bands' options cached at the edge. We implemented ISR with 60-second revalidation windows specifically timed to match the average attention span of a metalhead in purchase mode. Our Nginx configuration included rate limiting that could handle 10,000 simultaneous requests per second—essentially the digital equivalent of a sold-out arena doing synchronized headbanging. We set up 50 edge locations across Europe and North America, ensuring sub-100ms response times even when fans were accessing from tour buses in the middle of Norwegian fjords. The queue system was engineered to withstand the digital equivalent of a mosh pit, with Redis-backed session management that could handle more concurrent users than Wacken Open Air has attendees.",
    results: [
      {
        metric: "Time to Purchase",
        improvement: "From 'website crashed before checkout' to 2.3 seconds average"
      },
      {
        metric: "Concurrent Users",
        improvement: "Handled 47,000 simultaneous metalheads without breaking a sweat"
      },
      {
        metric: "Laptop Survival Rate",
        improvement: "Keyboard destruction incidents down 98%"
      },
      {
        metric: "Lars's Blood Pressure",
        improvement: "From 'imminent stroke' to 'merely headbanging aggressively'"
      },
      {
        metric: "Sellout Time",
        improvement: "All 50,000 tickets sold in 8 minutes (previous attempt: site crashed in 30 seconds)"
      }
    ],
    testimonial: {
      quote: "BROTHERS AND SISTERS OF THE ETERNAL SCREAM! For fifteen years, our ticket sales have been more chaotic than a Slaughter's Throne mosh pit! Last year, my server guy quit mid-sale and joined a monastery to 'find peace.' This year, WebSpeed Pro delivered a solution faster and more relentless than a blast beat from Hell's Drummer himself! Fifty thousand tickets, eight minutes, ZERO downtime! Our fans actually had time to read the lineup before clicking 'buy'—which is probably why nobody complained when they realized they'd accidentally purchased the $2,000 'Sleep in a Coffin Backstage' package! I'm naming my next air guitar after their lead developer! WebSpeed Pro doesn't just optimize websites—they optimize THE VERY FABRIC OF METAL ITSELF!",
      author: "Lars 'The Hammer' Thorenson",
      position: "Festival Founder & Professional Headbanger, Eternal Scream Festival"
    },
    technologies: [
      "React Router SSG (Static Site Generation for Maximum Brutality)",
      "ISR tuned to metal-fan attention spans",
      "Nginx with mosh-pit-grade rate limiting",
      "Redis for session management under extreme load",
      "50 CDN edge locations (including one inside a Norwegian mountain)",
      "Docker containers (running on servers cooled by Norwegian winter air)"
    ],
    projectDuration: "5 weeks of intense headbanging and coding",
    created: "2024-06-15T10:00:00Z",
    changed: new Date().toISOString(),
    status: true
  },
  "iron-destiny-streaming-apocalypse": {
    slug: "iron-destiny-streaming-apocalypse",
    title: "Delivering 4K Concert Streams to 500K Metalheads Without Melting Our Servers",
    client: "Iron Destiny's Digital Dominion",
    industry: "Heavy Metal Streaming Platform",
    challenge: "Iron Destiny, the legendary power metal band fronted by vocalist Rick 'The Destroyer' Kensington (definitely not a tribute to anyone, just happens to have similar range and stage presence), decided to launch their own streaming platform for exclusive concert footage, behind-the-scenes destruction, and a 24/7 channel showing nothing but guitar solos. Their vision was beautiful. Their infrastructure was not. During the beta launch of their first 4K stream—a three-hour concert featuring a 15-minute drum solo and a guitar battle between band members—the servers caught fire. Literally. The hosting company sent them a bill for fire extinguisher refills. With 500,000 rabid fans demanding access and the band threatening to write a concept album about bad DevOps practices, something had to change. The band's bassist, known only as 'Thunder Steve,' was already writing lyrics about '500 errors' and 'timeout of the damned.'",
    solution: "We architected a streaming solution more powerful than a Marshall stack turned to eleven. Using React Router's SSR with edge caching, we pre-rendered all navigation, concert listings, and metadata pages at build time, ensuring the UI loaded instantly even while video streams were being established. We implemented a hybrid CDN strategy with 80 global edge locations, each equipped with video transcoding capabilities and smart bandwidth detection. Nginx was configured with adaptive bitrate streaming, automatically downgrading quality for fans on Norwegian forest tour buses while maintaining 4K glory for those with fiber connections. The video player itself used lazy-loading techniques so aggressive that it would start buffering the guitar solo before the verse even finished. We built a custom ISR strategy that regenerated concert archive pages every 5 minutes, ensuring new uploads appeared faster than Rick could hit his signature high E. Redis caching handled session management for half a million concurrent viewers, with failover systems so redundant they could survive a literal Viking raid on the data center.",
    results: [
      {
        metric: "Concurrent 4K Streams",
        improvement: "From 'servers on fire at 10K viewers' to 500K stable streams"
      },
      {
        metric: "Time to First Frame",
        improvement: "From 45 seconds to 1.2 seconds"
      },
      {
        metric: "Buffering Incidents",
        improvement: "Reduced by 97% (the remaining 3% were fans with dial-up in Siberia)"
      },
      {
        metric: "Server Fire Incidents",
        improvement: "From 3 per month to zero"
      },
      {
        metric: "Thunder Steve's Lyrics",
        improvement: "From angry DevOps rants to songs about the beauty of edge caching"
      }
    ],
    testimonial: {
      quote: "Listen up, maggots! For THIRTY YEARS I've been screaming into microphones and destroying guitar necks on stage! I've played for crowds of 100,000 at festivals where the mud was knee-deep and the beer flowed like rivers of Valhalla! But nothing—NOTHING!—prepared me for the absolute NIGHTMARE of trying to stream a concert in 4K! Our first attempt was more disastrous than that time our pyrotechnics guy got the timing wrong and set my hair on fire during the ballad! WebSpeed Pro came in like a CAVALRY OF TECH WARRIORS! They built us a streaming platform so powerful, so RUTHLESSLY EFFICIENT, that we streamed our reunion concert to half a million fans simultaneously! The video loaded faster than I can hit a high E! Fans from Tokyo to Toronto watched in crystal-clear 4K while we performed a fifteen-minute instrumental odyssey about Norse mythology! Thunder Steve stopped writing angry songs about server timeouts and started writing power ballads about 'The Glory of CDN Edge Locations'! If web performance was a metal genre, WebSpeed Pro would be the HEADLINERS AT WACKEN! HAIL TO THE KINGS OF OPTIMIZATION!",
      author: "Rick 'The Destroyer' Kensington",
      position: "Lead Vocalist & High Note Specialist, Iron Destiny"
    },
    technologies: [
      "React Router SSR with Aggressive Edge Caching",
      "Nginx with adaptive bitrate streaming",
      "80 global CDN edge locations",
      "Redis for session management (half a million concurrent sessions)",
      "Custom ISR with 5-minute regeneration cycles",
      "Docker containers (running in air-gapped metal fortresses)",
      "Video transcoding at the edge (because not everyone has gigabit fiber)"
    ],
    projectDuration: "6 weeks (including mandatory headbanging breaks)",
    created: "2024-09-01T00:00:00Z",
    changed: new Date().toISOString(),
    status: true
  }
};

export const getCaseStudiesList = (): CaseStudiesListData => {
  return {
    jsonapi: {
      version: "1.0"
    },
    data: Object.values(caseStudiesData).map(study => ({
      type: "node--case_study",
      id: generateId(study.slug),
      attributes: {
        slug: study.slug,
        title: study.title,
        client: study.client,
        excerpt: study.challenge.substring(0, 200) + "...",
        created: study.created
      },
      links: {
        self: {
          href: `/jsonapi/node/case_study/${generateId(study.slug)}`
        }
      }
    }))
  };
};

export const getCaseStudyBySlug = (slug: string): CaseStudyData | null => {
  const study = caseStudiesData[slug];

  if (!study) {
    return null;
  }

  const id = generateId(slug);

  return {
    jsonapi: {
      version: "1.0",
      meta: {
        links: {
          self: {
            href: "http://jsonapi.org/format/1.0/"
          }
        }
      }
    },
    data: {
      type: "node--case_study",
      id,
      attributes: study,
      links: {
        self: {
          href: `/jsonapi/node/case_study/${id}`
        }
      }
    },
    links: {
      self: {
        href: `/jsonapi/node/case_study/${id}`
      }
    }
  };
};

// Helper function to generate consistent IDs from slugs
function generateId(slug: string): string {
  // Simple hash to generate consistent UUID-like IDs
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = ((hash << 5) - hash) + slug.charCodeAt(i);
    hash = hash & hash;
  }
  const hashStr = Math.abs(hash).toString(16).padStart(8, '0');
  return `${hashStr.substring(0, 8)}-0000-0000-0000-${hashStr.padEnd(12, '0').substring(0, 12)}`;
}
