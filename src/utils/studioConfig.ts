/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * The studio's front-desk phone number, shown wherever the customer site
 * tells someone to call the studio directly.
 *
 * Was previously repeated as a literal string in several components — kept
 * here so a number change only has to happen once.
 */
export const STUDIO_PHONE = '+966 54 822 2055';

/*
 * The studio's public contact details. The home page's "Slow down & visit us"
 * block, the footer's social buttons and the Contact page all read these, so a
 * change is made once.
 */

/** WhatsApp: bare international digits for wa.me, and the formatted form. */
export const STUDIO_WHATSAPP_DIGITS = '966548182404';
export const STUDIO_WHATSAPP_DISPLAY = '+966 54 818 2404';
export const STUDIO_WHATSAPP_URL = `https://wa.me/${STUDIO_WHATSAPP_DIGITS}`;

export const STUDIO_EMAIL = 'arty.cafe85@gmail.com';

/** The café's address (client-confirmed, Dec 2026). Home "Visit us" block and the Contact page. */
export const STUDIO_ADDRESS = 'Prince Nayef Street, Al Zahra District, Jeddah, Saudi Arabia';
export const STUDIO_ADDRESS_AR = 'شارع الأمير نايف، حي الزهراء، جدة، المملكة العربية السعودية';
/** The short form shown on the booking confirmation and in the calendar file. */
export const STUDIO_ADDRESS_SHORT = 'Prince Nayef St, Al Zahra, Jeddah';
export const STUDIO_ADDRESS_SHORT_AR = 'شارع الأمير نايف، الزهراء، جدة';
/** The company that operates Arty Café, as written on its official documents. */
export const STUDIO_LEGAL_NAME = 'Hiba Reda Mohammed Marei Arts Company';
export const STUDIO_LEGAL_NAME_AR = 'شركة هبه رضا محمد مرعي للفنون';
/** Commercial Registration — Unified National Number (الرقم الوطني الموحد). */
export const STUDIO_CR_UNIFIED_NO = '7023475275';
/** VAT registration number (الرقم الضريبي). */
export const STUDIO_VAT_NO = '312288880100003';

/** The café's map pin, and a Google Maps link straight to it. */
export const STUDIO_COORDINATES = { lat: 21.5896987, lng: 39.1288228 } as const;
export const STUDIO_MAPS_URL = `https://maps.google.com/?q=${STUDIO_COORDINATES.lat},${STUDIO_COORDINATES.lng}`;

/**
 * Opening hours, every day. Rendered by <StudioHours />, which writes the
 * Arabic as Arabic (مساءً / منتصف الليل, not PM / AM) and isolates only the
 * digits, so the line never reorders in RTL.
 */
export const STUDIO_HOURS = {
  en: { opens: '05:00 PM', closes: '12:00 AM' },
  ar: { opens: '5:00', opensPeriod: 'مساءً', closes: '12:00', closesPeriod: 'منتصف الليل' }
} as const;

export const STUDIO_INSTAGRAM_HANDLE = '@arty.cafe';
export const STUDIO_INSTAGRAM_URL = 'https://www.instagram.com/arty.cafe';
export const STUDIO_TIKTOK_URL = 'https://www.tiktok.com/@artycafe';
export const STUDIO_FACEBOOK_URL = 'https://www.facebook.com/people/Arty-Cafe/100041894486483/';

/** STUDIO_PHONE as a tel: link. */
export const STUDIO_PHONE_TEL = `tel:${STUDIO_PHONE.replace(/\s+/g, '')}`;
