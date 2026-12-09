// All links to the existing ChatBotz SaaS app are configured here via .env.
// The marketing site never talks to the SaaS backend; it only links to it.
export const LOGIN_URL = import.meta.env.VITE_LOGIN_URL || '#'
export const SIGNUP_URL = import.meta.env.VITE_SIGNUP_URL || '#'
export const SITE_URL = import.meta.env.VITE_SITE_URL || ''
export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'info.spitel@gmail.com'
export const CONTACT_PHONE = '+91 78920 59939'
export const CONTACT_PHONE_HREF = 'tel:+917892059939'
