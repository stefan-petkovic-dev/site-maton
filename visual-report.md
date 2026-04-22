# Visual QA Report

Routes visited: 4
Page-views (route × viewport): 12
Page load failures: 0
a11y violations (serious+): 8
Console errors: 0
Dead buttons / link issues: 7

Total new findings: 19

## a11y-runtime (8)

- [high] app/page.tsx: [mobile] aria-hidden-focus: Ensure aria-hidden elements are not focusable nor contain focusable elements (1 node(s))
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\home-mobile.png
- [high] app/page.tsx: [tablet] aria-hidden-focus: Ensure aria-hidden elements are not focusable nor contain focusable elements (1 node(s))
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\home-tablet.png
- [high] app/privacy/page.tsx: [mobile] aria-hidden-focus: Ensure aria-hidden elements are not focusable nor contain focusable elements (1 node(s))
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\privacy-mobile.png
- [high] app/privacy/page.tsx: [tablet] aria-hidden-focus: Ensure aria-hidden elements are not focusable nor contain focusable elements (1 node(s))
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\privacy-tablet.png
- [high] app/sitemap-page/page.tsx: [mobile] aria-hidden-focus: Ensure aria-hidden elements are not focusable nor contain focusable elements (1 node(s))
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\sitemap-page-mobile.png
- [high] app/sitemap-page/page.tsx: [tablet] aria-hidden-focus: Ensure aria-hidden elements are not focusable nor contain focusable elements (1 node(s))
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\sitemap-page-tablet.png
- [high] app/terms/page.tsx: [mobile] aria-hidden-focus: Ensure aria-hidden elements are not focusable nor contain focusable elements (1 node(s))
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\terms-mobile.png
- [high] app/terms/page.tsx: [tablet] aria-hidden-focus: Ensure aria-hidden elements are not focusable nor contain focusable elements (1 node(s))
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\terms-tablet.png

## dead-button (7)

- [medium] app/page.tsx: Button "" could not be clicked (not visible or interactable)
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\home-desktop.png
- [medium] app/privacy/page.tsx: Button "" could not be clicked (not visible or interactable)
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\privacy-desktop.png
- [medium] app/privacy/page.tsx: Button "" could not be clicked (not visible or interactable)
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\privacy-desktop.png
- [medium] app/sitemap-page/page.tsx: Button "" could not be clicked (not visible or interactable)
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\sitemap-page-desktop.png
- [medium] app/sitemap-page/page.tsx: Button "" could not be clicked (not visible or interactable)
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\sitemap-page-desktop.png
- [medium] app/terms/page.tsx: Button "" could not be clicked (not visible or interactable)
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\terms-desktop.png
- [medium] app/terms/page.tsx: Button "" could not be clicked (not visible or interactable)
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\terms-desktop.png

## visual (4)

- [critical] app/page.tsx: Tablet viewport: a large blank white void spans roughly half the page height in the features section — the feature cards appear invisible, consistent with MotionReveal animations frozen at opacity-0 because no scroll was triggered before capture.
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\home-desktop.png
- [high] app/page.tsx: Mobile viewport: the features grid cards are entirely invisible below the 'Automation that grows with you' section heading, leaving a blank content area where the card grid should appear.
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\home-desktop.png
- [medium] app/page.tsx: Tablet viewport: only two of the three pillar cards (Connect and Automate) are visible before the blank void begins — the Scale card is absent from the rendered layout.
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\home-desktop.png
- [low] app/page.tsx: Tablet viewport: the rightmost logo marquee item ('Salesforce') appears clipped at the viewport edge, suggesting overflow on the marquee track is not fully contained.
  - screenshot: C:\Users\stefa\Desktop\website-output\maton\build\visual-screenshots\home-desktop.png
