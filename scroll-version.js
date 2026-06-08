document.addEventListener('DOMContentLoaded', () => {
  const screen = document.getElementById('screen');
  const adBanner = document.getElementById('adBannerScroll');
  const adCard = document.getElementById('adCardScroll');
  const adCompactContent = document.getElementById('adCompactContent');
  const adLabelFixed = document.querySelector('.ad-label-fixed');
  const adExpandedScroll = document.getElementById('adExpandedScroll');

  // Reset scroll position to top
  screen.scrollTop = 0;

  // Track the scroll position when ad becomes fully visible
  let adFullyVisibleScrollTop = null;
  const SCROLL_DISTANCE_TO_EXPAND = 100; // pixels to scroll after ad is fully visible

  screen.addEventListener('scroll', () => {
    const adBannerRect = adBanner.getBoundingClientRect();
    const screenRect = screen.getBoundingClientRect();

    // Calculate how much of the ad banner is visible
    const visibleTop = Math.max(adBannerRect.top, screenRect.top);
    const visibleBottom = Math.min(adBannerRect.bottom, screenRect.bottom);
    const visibleHeight = Math.max(0, visibleBottom - visibleTop);
    const visibleRatio = visibleHeight / adBannerRect.height;

    // Check if ad is fully visible
    if (visibleRatio >= 1.0 && adFullyVisibleScrollTop === null) {
      adFullyVisibleScrollTop = screen.scrollTop;
    }

    // Reset if scrolled back up
    if (visibleRatio < 1.0) {
      adFullyVisibleScrollTop = null;
    }

    // Calculate progress based on additional scroll after ad is fully visible
    let progress = 0;
    if (adFullyVisibleScrollTop !== null) {
      const additionalScroll = screen.scrollTop - adFullyVisibleScrollTop;
      progress = Math.min(Math.max(additionalScroll / SCROLL_DISTANCE_TO_EXPAND, 0), 1);
    }

    console.log('Visible ratio:', visibleRatio, 'Additional scroll:', adFullyVisibleScrollTop ? screen.scrollTop - adFullyVisibleScrollTop : 0, 'Progress:', progress);

    // Calculate values based on progress
    const minHeight = 48;
    const maxHeight = 81;
    const currentHeight = minHeight + (maxHeight - minHeight) * progress;

    // Apply height
    adBanner.style.height = `${currentHeight}px`;
    adCard.style.height = `${currentHeight}px`;

    // Keep background white (no color transition)
    adCard.style.backgroundColor = '#fff';
    adCard.style.borderColor = '#efefef';

    // Content opacity transitions
    // Compact content fades out from 0.3 to 0.5
    if (progress < 0.3) {
      adCompactContent.style.opacity = '1';
      adLabelFixed.style.opacity = '1';
    } else if (progress < 0.5) {
      const fadeProgress = (progress - 0.3) / 0.2;
      adCompactContent.style.opacity = String(1 - fadeProgress);
      adLabelFixed.style.opacity = String(1 - fadeProgress);
    } else {
      adCompactContent.style.opacity = '0';
      adLabelFixed.style.opacity = '0';
    }

    // Expanded content fades in from 0.5 to 0.7
    if (progress < 0.5) {
      adExpandedScroll.style.opacity = '0';
    } else if (progress < 0.7) {
      const fadeInProgress = (progress - 0.5) / 0.2;
      adExpandedScroll.style.opacity = String(fadeInProgress);
    } else {
      adExpandedScroll.style.opacity = '1';
    }

    // Adjust padding based on progress
    if (progress < 0.3) {
      adCard.style.padding = '0 13px';
    } else {
      const paddingProgress = (progress - 0.3) / 0.7;
      const leftPadding = 13 + (16 - 13) * paddingProgress;
      adCard.style.padding = `${12 * paddingProgress}px 0 ${12 * paddingProgress}px ${leftPadding}px`;
    }
  });
});
