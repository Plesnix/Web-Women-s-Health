# Women's Health Clinic - Content Editing Guide

This guide shows how to edit all the placeholder text and images in the landing page.

## Quick Start: Visual Editor (Easiest)

1. Open the **Preview** panel in the Manus Management UI
2. **Click on any element** (text, image, button) on the page
3. Edit directly in the visual editor
4. Changes save automatically

---

## Detailed Content Locations

### **Navigation Bar**
- **Logo Text**: "Hormone Clinic" → Edit in `client/src/components/Navigation.tsx` (line 31)
- **Navigation Links**: Home, About, Services, FAQ → Edit in `client/src/components/Navigation.tsx` (lines 19-22)
- **CTA Button**: "Book Consultation" → Edit in `client/src/components/Navigation.tsx` (line 54)

### **Hero Section**
- **Main Headline**: "Empowering Women's Health" → Edit in `client/src/components/HeroSection.tsx` (line 19-21)
- **Subtext**: "Experience compassionate..." → Edit in `client/src/components/HeroSection.tsx` (line 22-23)
- **CTA Buttons**: "Book Now" and "Learn More" → Edit in `client/src/components/HeroSection.tsx` (lines 24-27)
- **Hero Image**: Replace `/images/hero-banner.jpg` with your image (line 35)

### **Services Grid**
Located in `client/src/components/ServicesGrid.tsx`

Three service cards with:
- **Service 1: Menopause Support**
  - Title: "Menopause Support" (line 18)
  - Description: "Navigate menopause..." (line 19-21)
  - Image: `/images/services-menopause.jpg` (line 67)

- **Service 2: Wellness & Prevention**
  - Title: "Wellness & Prevention" (line 23)
  - Description: "Proactive health management..." (line 24-26)
  - Image: `/images/services-wellness.jpg` (line 67)

- **Service 3: Hormone Therapy**
  - Title: "Hormone Therapy" (line 28)
  - Description: "Safe, evidence-based..." (line 29-31)
  - Image: `/images/services-consultation.jpg` (line 67)

### **Why Choose Us Section**
Located in `client/src/components/WhyChooseUs.tsx`

- **First Block Title**: "Evidence-Based Care" (line 19-21)
- **First Block Text**: "We cut through the confusion..." (line 22-23)
- **First Block Quote**: "Science-backed treatment plans" (line 25-26)
- **First Block Image**: `/images/why-choose-us.jpg` (line 35)

- **Second Block Title**: "Specialist Expertise" (line 57-59)
- **Second Block Text**: "Our clinicians have advanced..." (line 60-61)
- **Second Block Quote**: "Specialist knowledge you can trust" (line 63-64)
- **Second Block Image**: `/images/services-consultation.jpg` (line 47)

### **Testimonials Section**
Located in `client/src/components/Testimonials.tsx`

Three testimonial cards (lines 19-36):
- **Testimonial 1**: Sarah M. - "I had seen my GP..."
- **Testimonial 2**: Dr Rebecca Peat - "Exceptional service..."
- **Testimonial 3**: Emma T. - "The clinic provides..."

Edit the `testimonials` array to change names and review text.

### **Footer**
Located in `client/src/components/Footer.tsx`

- **Phone Number**: "01273 569059" (line 23)
- **Email**: "enquiries@clinic.com" (line 30)
- **Address**: "Crown House, 27 Old Gloucester Street..." (line 37-38)
- **Social Media Links**: Facebook, Instagram, Email (lines 58-68)
- **Quick Links**: Home, About Us, Services, Testimonials (lines 51-56)
- **Footer CTA**: "Ready to Take Control of Your Health?" (line 80)
- **Copyright**: "© 2024 Women's Health Clinic..." (line 97)

---

## How to Replace Images

### **Using Visual Editor (Easiest)**
1. Click on any image on the page
2. Select "Replace Image"
3. Upload your new image
4. Done!

### **Using File System**
1. Navigate to `client/public/images/`
2. Replace these files with your images (keep the same filenames):
   - `hero-banner.jpg` - Main hero image
   - `services-menopause.jpg` - Menopause service card
   - `services-wellness.jpg` - Wellness service card
   - `services-consultation.jpg` - Consultation/Hormone Therapy card
   - `why-choose-us.jpg` - Why Choose Us section image

---

## How to Change Colors

All colors are defined in `client/src/index.css`:

- **Primary Color (Teal)**: `--primary: #4DB8C4;` (line 5212)
- **Secondary Color (Warm Beige)**: `--secondary: #F5EFE7;` (line 5213)
- **Accent Color (Sage Green)**: `--accent: #A8C9A3;` (line 5214)
- **Background**: `--background: #FAFAF8;` (line 5215)
- **Text Color**: `--foreground: #2C3E50;` (line 5216)

Simply change the hex color codes to your preferred colors.

---

## How to Add New Sections

If you need to add new sections (FAQ, Blog, etc.):

1. Create a new component file in `client/src/components/`
2. Add it to `client/src/pages/Home.tsx` (import and add to the JSX)
3. Style using Tailwind CSS classes

---

## Tips for Editing

- **Keep animations**: The page has smooth entrance animations - don't remove the `animate-in` classes
- **Maintain responsive design**: Use Tailwind's `md:` prefix for tablet/desktop styles
- **Test on mobile**: Always check how changes look on mobile devices
- **Backup before major changes**: Create a checkpoint before making large edits

---

## Need Help?

If you're unsure about any edits, ask the developer or refer to the component comments at the top of each file - they explain the design philosophy and key styling decisions.

Happy editing! 🎉
