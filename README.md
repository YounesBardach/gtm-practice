<p align="center">
  <img src="https://i.postimg.cc/BvCvc5M7/gtm.png" alt="GTM Practice Project Banner" width="900" />
</p>

<div align="center">

## GTM Practice Project (HTML + JavaScript + Shopify + Google Tag Manager)

A comprehensive demonstration of Google Tag Manager implementation and event tracking on a practice website.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Google Tag Manager](https://img.shields.io/badge/Google_Tag_Manager-4285F4?logo=google&logoColor=white)](https://marketingplatform.google.com/about/tag-manager/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

</div>

---

## Table of Contents

- [About](#about)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [GTM Implementation](#gtm-implementation)

---

## About

This project is a practice environment for implementing and testing Google Tag Manager (GTM). It provides a realistic website structure with various interactive elements that can be tracked using GTM events.

## Prerequisites

- **Web Browser**: Modern browser with JavaScript enabled
- **Google Tag Manager Account**: Access to GTM for container setup
- **Basic Knowledge**: Understanding of HTML, CSS, and JavaScript
- **Local Development**: Ability to serve HTML files locally or host them

## Quick Start

```bash
# 1) Clone or download the repository
git clone <repository-url>
cd gtm-practice

# 2) Open the project in your browser
# Option A: Double-click index.html
# Option B: Serve locally using a simple HTTP server
python -m http.server 8000
# Then open http://localhost:8000 in your browser

# 3) Set up GTM container (see GTM Implementation section)
# 4) Replace GTM-WH4NMHXX with your container ID
# 5) Test event tracking and GTM functionality
```

## GTM Implementation

The project is pre-configured with a GTM container ID (`GTM-WH4NMHXX`). To use your own:

1. **Create GTM Container**: Set up a new container in Google Tag Manager
2. **Update Container ID**: Replace `GTM-WH4NMHXX` in `index.html` with your container ID
3. **Deploy Container**: Publish your GTM container to make it live

### GTM & GA4 Integration Screenshots:

<p align="center">
  <img src="https://i.postimg.cc/d39MgnZg/container.png" alt="GTM Custom Website Container" width="700" />
</p>
<p align="center">
  <img src="https://i.postimg.cc/sDVC5Ftz/ga4-integration.png" alt="GA4 Debug View" width="700" />
</p>
<p align="center">
  <img src="https://i.postimg.cc/wvhnsF23/shopify-integration.png" alt="GTM Shopify Integration" width="700" />
</p>
