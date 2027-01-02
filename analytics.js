/* WHY THE NOISE — optional, consent-first analytics */
(() => {
  "use strict";
  const ID = "G-FL183E5DLR";
  const KEY = "wtn-analytics-consent-v1";
  const OFF = "ga-disable-" + ID;
  const COOKIE_AGE = 15552000;
  const denied = {analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"};
  let active = false;
  window[OFF] = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
  window.gtag("consent","default",denied);
  const banner = document.getElementById("wtn-consent");
  if (!banner) return;
  const opener = document.querySelectorAll("[data-cookie-settings]");
  const closeButton = banner.querySelector("[data-consent-close]");
  let lastOpener = null;

  function readChoice() {
    try {
      const record = JSON.parse(localStorage.getItem(KEY) || "null");
      if (record && (record.choice === "accept" || record.choice === "reject") &&
          Number.isFinite(record.expiresAt) && record.expiresAt > Date.now()) return record.choice;
    } catch (e) {}
    return null;
  }
  function saveChoice(choice) {
    const expiry = new Date();
    expiry.setMonth(expiry.getMonth()+6);
    try { localStorage.setItem(KEY, JSON.stringify({choice,expiresAt:expiry.getTime()})); }
    catch (e) {}
  }
  function clearAnalyticsCookies() {
    try {
      const cookies = document.cookie.split(";").map(s => s.trim().split("=")[0]);
      const allowed = cookies.filter(name => name === "_ga" || name.startsWith("_ga_"));
      for (const name of allowed) {
        const removal = name + "=; Max-Age=0; Path=/; SameSite=Lax; Secure";
        document.cookie = removal;
        document.cookie = removal + "; Domain=whythenoise.it";
        document.cookie = removal + "; Domain=" + location.hostname;
      }
    } catch(e) {}
  }
  function safePageLocation() {
    const url = new URL(location.href);
    const safe = new URL(url.origin + url.pathname);
    for (const key of ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","utm_id"]) {
      const v = url.searchParams.get(key);
      if (v && v.length <= 120 && !/@/.test(v)) safe.searchParams.set(key,v);
    }
    return safe.href;
  }
  function enableAnalytics() {
    if (active) return;
    active = true;
    window[OFF] = false;
    window.gtag("consent","update",{...denied,analytics_storage:"granted"});
    window.gtag("js",new Date());
    window.gtag("config",ID,{
      allow_google_signals:false,
      allow_ad_personalization_signals:false,
      cookie_domain:"whythenoise.it",
      cookie_expires:COOKIE_AGE,
      cookie_update:false,
      cookie_flags:"SameSite=Lax;Secure",
      page_location:safePageLocation(),
      send_page_view:true
    });
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(tag);
  }
  function showSettings(from) {
    lastOpener = from || null;
    closeButton.hidden = !readChoice();
    banner.hidden = false;
    if (from) banner.querySelector("[data-consent='reject']").focus();
  }
  function hideSettings() {
    banner.hidden = true;
    if (lastOpener) {lastOpener.focus(); lastOpener = null;}
  }
  function choose(choice) {
    saveChoice(choice);
    if (choice === "accept") {
      enableAnalytics();
      hideSettings();
      return;
    }
    const wasActive = active;
    active = false;
    window[OFF] = true;
    clearAnalyticsCookies();
    hideSettings();
    // Reload after revocation to remove the already-loaded third-party tag.
    if (wasActive) location.reload();
  }
  function track(name,params) {
    if (active && !window[OFF]) window.gtag("event",name,{...params,send_to:ID});
  }

  banner.querySelectorAll("[data-consent]").forEach(b=>b.addEventListener("click",()=>choose(b.dataset.consent)));
  closeButton.addEventListener("click",()=>hideSettings());
  opener.forEach(button=>button.addEventListener("click",()=>showSettings(button)));
  const saved = readChoice();
  if (saved === "accept") enableAnalytics();
  else {
    clearAnalyticsCookies();
    if (saved !== "reject") showSettings();
  }
  window.addEventListener("storage",e=>{
    if (e.key===KEY && active && readChoice()!=="accept") {
      active=false; window[OFF]=true; clearAnalyticsCookies(); location.reload();
    }
  });
  // Delegate clicks so dynamically rendered catalog cards are covered.
  document.addEventListener("click",e=>{
    if (!active || !(e.target instanceof Element)) return;
    const player = e.target.closest("#load-player");
    if (player) track("spotify_player_open",{release_title:"Fuori posto",music_platform:"Spotify"});
    const link=e.target.closest("a[href]");
    if (!link) return;
    let u; try {u=new URL(link.href,location.href);} catch(e){return;}
    if (u.protocol!=="https:" && u.protocol!=="http:") return;
    const host=u.hostname.toLowerCase().replace(/^www\./,"");
    const card=link.closest(".release");
    const release=link.dataset.releaseTitle || card?.querySelector("h3")?.textContent?.trim() || (u.pathname==="/track/6fohABWyCwer5iOa7J7HHr"?"Fuori posto":"");
    const campaign=link.dataset.campaign || new URL(location.href).searchParams.get("utm_campaign") || "";
    const campaignParams=/^[a-zA-Z0-9_-]{1,80}$/.test(campaign)?{campaign_name:campaign}:{};
    const platforms={"open.spotify.com":"Spotify","music.youtube.com":"YouTube Music","youtube.com":"YouTube","youtu.be":"YouTube","tiktok.com":"TikTok","instagram.com":"Instagram","facebook.com":"Facebook","music.apple.com":"Apple Music","deezer.com":"Deezer"};
    if (link.dataset.reel) {
      track("reel_click",{reel_title:link.dataset.reel,social_platform:platforms[host]||host,...(release?{release_title:release}:{}),...campaignParams});
    } else if (host==="open.spotify.com" || /^music\.amazon\.(it|co\.uk|com|com\.au|de|fr|es|ro|co\.jp)$/.test(host) || ["music.youtube.com","music.apple.com","deezer.com"].includes(host) || (["youtube.com","youtu.be"].includes(host)&&link.dataset.releaseTitle)) {
      const isProfile=host==="open.spotify.com"&&u.pathname.startsWith("/artist/");
      track("music_click",{music_platform:platforms[host]||"Amazon Music",destination_type:isProfile||u.pathname.includes("/artist/")?"artist_profile":"release",...(release?{release_title:release}:{}),...campaignParams});
    } else if (u.origin===location.origin && ["/natale/","/en/christmas/","/ro/craciun/","/ko/christmas/"].includes(u.pathname)) {
      track("christmas_landing_click",{release_title:"Buon Natale, più o meno"});
    } else if (u.origin===location.origin && /\/WTN-(Press-Kit|Artist-Overview-2027)\.pdf$/i.test(u.pathname)) {
      track("presskit_download",{file_name:u.pathname.split("/").pop()});
    } else if (u.origin===location.origin && /\/(mi-ami-come-gucci|come-i-jalisse-a-sanremo|ko\/fuori-posto)\/$/.test(u.pathname)) {
      const title=u.pathname.includes("mi-ami-come-gucci")?"Mi ami come Gucci":u.pathname.includes("come-i-jalisse-a-sanremo")?"Come i Jalisse a Sanremo":"겉돌아";
      track("campaign_landing_click",{release_title:title,...campaignParams});
    } else if (["youtube.com","youtu.be","instagram.com","facebook.com","tiktok.com"].includes(host)) {
      track("social_click",{social_platform:platforms[host],...campaignParams});
    }
  },true);
})();
