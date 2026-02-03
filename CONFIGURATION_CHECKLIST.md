# Action Items - Complete These Steps for Full SEO Benefits

## 🔴 CRITICAL - Do These First

### 1. Update Business Information in index.html
**File:** `index.html`

Find and replace these placeholders:
- `+91-XXXXXXXXXX` → Your actual clinic phone number
- `Your Clinic Address` → Full clinic address
- `Your City`, `Your State`, `000000` → Actual location details

**Where to find them in the file:**
- Line ~45: Phone in HealthAndBeautyBusiness schema
- Line ~58-61: Complete address block
- Line ~65-70: Opening hours (update your actual hours)

**Example:**
```json
"telephone": "+91-9595989374",
"address": {
  "streetAddress": "Shop No. 5, Bhekrai Nagar",
  "addressLocality": "Pune",
  "addressRegion": "Maharashtra",
  "postalCode": "411014",
  "addressCountry": "IN"
}
```

### 2. Update Social Media Links
**File:** `index.html` (lines ~84-92)

Replace `@mermveda` with your actual Twitter/X handle:
```html
<meta name="twitter:site" content="@YOUR_HANDLE" />
<meta name="twitter:creator" content="@YOUR_HANDLE" />
```

**File:** `index.html` (lines ~74-78)

Update social media URLs:
```json
"sameAs": [
  "https://www.facebook.com/YOUR_PAGE",
  "https://www.instagram.com/YOUR_HANDLE",
  "https://twitter.com/YOUR_HANDLE"
]
```

### 3. Update OG Image Path
**File:** `index.html` (multiple locations)

Create or upload a 1200x630px image at `/public/images/og-image.jpg`

The image should show:
- Your clinic or treatment room
- Text overlay with "Mermveda Healthcare"
- Professional, healthcare-appropriate design

Update all references:
- Line ~33: `og:image` property
- Line ~93: `twitter:image` property

### 4. Update Footer Email
**File:** `src/app/components/Footer.jsx` (line ~82)

Change from:
```jsx
<a href="mailto:info@mermveda.com"
```

To your actual email address.

---

## 🟡 IMPORTANT - High Priority

### 5. Update Clinic Information
**File:** `src/app/components/Footer.jsx` (lines ~11-32)

Update all three clinic branches with:
- Actual addresses
- Actual phone numbers
- Correct operating hours
- Any additional branches

```jsx
const branches = [
  {
    name: 'Bhekrai Nagar',
    address: 'Your actual address here',
    hours: '9:00 AM - 9:00 PM',
    phone: '9595989374'
  },
  // ... update other branches
];
```

### 6. Submit Sitemap to Google
1. Go to: `https://search.google.com/search-console`
2. Select your property
3. Go to **Sitemaps** section
4. Add new sitemap: `https://www.mermveda.com/sitemap.xml`
5. Wait for "Success" status

### 7. Create Google Business Profile
1. Go to: `https://business.google.com/`
2. Create profile for each clinic location
3. Add:
   - Clinic name
   - Address (must match website)
   - Phone number (must match website)
   - Hours of operation
   - Website URL
   - Service categories
4. Verify with Google
5. Add clinic photos
6. Encourage patient reviews

### 8. Setup Google Analytics 4
1. Go to: `https://analytics.google.com/`
2. Create GA4 property
3. Add measurement ID to your website (or use Google Tag Manager)
4. Track these events:
   - Page views
   - Appointment bookings
   - Phone calls
   - Form submissions

---

## 🟢 NICE TO HAVE - Medium Priority

### 9. Create Google Knowledge Panel Content
Add to your website:
- Company logo (square, 300x300px minimum)
- High-quality clinic photos
- Staff credentials/bios
- Business hours (must be consistent everywhere)
- Service area map

### 10. Add Local Business Schema to Clinic Addresses
For each clinic location, add JSON-LD schema in appropriate page:

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Mermveda Healthcare - Bhekrai Nagar",
  "address": "...",
  "telephone": "...",
  "url": "https://www.mermveda.com/clinics"
}
```

### 11. Content Optimization
For each page, ensure:
- **H1:** Main heading (unique per page) ✅ Already set in Helmet
- **H2/H3:** Subheadings (use natural keywords)
- **Images:** Add alt text to all images
- **Links:** Link to related pages naturally

### 12. Mobile Optimization Verification
1. Open website on mobile device
2. Verify all pages load correctly
3. Test navigation works
4. Check buttons/forms are clickable
5. Verify text is readable

---

## 📋 Configuration Checklist

Use this checklist to track your progress:

### Immediate (This Week)
- [ ] Update business phone number in index.html
- [ ] Update clinic addresses in index.html
- [ ] Update clinic information in Footer.jsx
- [ ] Update social media links in index.html
- [ ] Update footer email address
- [ ] Upload OG image at /public/images/og-image.jpg

### Soon (Next 2 Weeks)
- [ ] Submit sitemap.xml to Google Search Console
- [ ] Create Google Business Profile
- [ ] Setup Google Analytics 4
- [ ] Test all pages load correctly
- [ ] Verify all URLs are accessible
- [ ] Check meta tags display correctly

### This Month
- [ ] Get first patient reviews on Google
- [ ] Add clinic photos to Google Business
- [ ] Monitor search console for errors
- [ ] Check ranking for 5 target keywords
- [ ] Analyze which pages get most traffic

### Ongoing
- [ ] Monthly: Review Search Console data
- [ ] Monthly: Check Core Web Vitals
- [ ] Monthly: Monitor keyword rankings
- [ ] Quarterly: Update content as needed
- [ ] Quarterly: Request patient reviews

---

## 🔗 Useful Links

### SEO Tools (Free)
- Google Search Console: https://search.google.com/search-console
- Google Analytics: https://analytics.google.com
- Google PageSpeed Insights: https://pagespeed.web.dev
- Mobile-Friendly Test: https://search.google.com/test/mobile-friendly
- Schema.org Validator: https://schema.org/validator
- Meta Tags Debugger (Facebook): https://developers.facebook.com/tools/debug

### Business Verification
- Google Business Profile: https://business.google.com
- Google Maps: https://maps.google.com
- Bing Places: https://www.bingplaces.com

### Healthcare-Specific Directories
- Justdial: https://www.justdial.com (for Indian clinics)
- Practo: https://www.practo.com
- Healthgrades (if in US)
- ZocDoc (if in US)

### Keyword Research (Optional)
- Google Keyword Planner: https://ads.google.com/intl/en_in/home/tools/keyword-planner/
- Ubersuggest: https://ubersuggest.com
- Ahrefs Keywords: https://ahrefs.com/keyword-generator

---

## 📞 Common Issues & Solutions

### Issue: Meta tags not showing in search results
**Solution:** Wait 1-2 weeks for Google to recrawl. Manually request indexing in Search Console.

### Issue: Pages not appearing in Google Search
**Solution:** Submit sitemap.xml in Search Console and check for crawl errors.

### Issue: Old content still showing in search results
**Solution:** Use "Remove" tool in Search Console, or update the URL with new content.

### Issue: OG image not showing on social media
**Solution:** 
1. Verify image file exists and is accessible
2. Use Facebook Debugger tool to refresh cache
3. Ensure image is at least 1200x630px
4. Try a JPG or PNG format

### Issue: Rankings not improving after 3 months
**Solution:**
1. Check Content matches target keywords
2. Improve page loading speed
3. Get more backlinks (citations from local directories)
4. Ensure good user experience (low bounce rate)
5. Consider paid ads while building organic presence

---

## 💡 Pro Tips for Better Rankings

1. **Add Content Regularly**
   - Blog about common health conditions
   - Add patient testimonials
   - Update with seasonal tips

2. **Optimize for Mobile**
   - 60%+ of searches are mobile
   - Make sure forms are easy to fill on mobile
   - Test on actual devices, not just browser

3. **Get Local Citations**
   - List on Justdial, Google Maps, Practo
   - Keep phone/address consistent everywhere
   - Encourage patient reviews (target 4.8+ stars)

4. **Link Building**
   - Link to quality healthcare resources from your site
   - Get featured in local healthcare articles
   - Partner with complementary healthcare providers

5. **Monitor Performance**
   - Weekly: Check if new pages are indexed
   - Weekly: Look for crawl errors
   - Monthly: Review top performing pages
   - Monthly: Identify low-performing pages to improve

---

**Last Updated:** February 1, 2026  
**Status:** Ready for configuration  
**Estimated Time to Complete:** 2-3 weeks
