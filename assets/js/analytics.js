// Counts visits to the site with PostHog's cookieless analytics, in the EU: no cookies, and nothing kept in the
// browser. PostHog tells visitors apart with a hash it makes on its servers. Sent: each page viewed, and taps on the
// App Store buttons (app_store_click, with where on the page). Nothing else is captured: no clicks, replays,
// heatmaps, surveys or feature flags. kanjiroad.com sends to the production project; anywhere else, such as a
// preview on localhost, to the development one.
(function () {
  var live = /(^|\.)kanjiroad\.com$/.test(location.hostname);
  var token = live
    ? "phc_zP7AEkAZ2NtwdHxpwgL8G48QgiyqC3Gcqznw8JyxLWDZ"
    : "phc_oDsExFPzemYLUXqyuPwUmz9p5Qc2FzCXeucghjotELi9";

  // PostHog's loader, as it gives it (posthog.com/docs/libraries/js): it loads the library from PostHog.
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

  posthog.init(token, {
    api_host: "https://eu.i.posthog.com",
    defaults: "2026-08-30",
    cookieless_mode: "always",
    person_profiles: "never",
    capture_pageview: true,
    capture_pageleave: false,
    autocapture: false,
    capture_dead_clicks: false,
    rageclick: false,
    capture_heatmaps: false,
    capture_exceptions: false,
    capture_performance: false,
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_flags: true
  });

  // The App Store buttons: the tap is sent at once, as the page is about to go.
  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("a.store");
    if (!link) return;
    posthog.capture("app_store_click", { placement: link.dataset.placement || "" }, { send_instantly: true });
  });
})();
