import twitterIcon from '../../assets/icons/socials/twitterIcon.svg'
import facebookIcon from '../../assets/icons/socials/facebookIcon.svg'
import instagramIcon from '../../assets/icons/socials/instagramIcon.svg'
import githubIcon from '../../assets/icons/socials/githubIcon.svg'

import visaIcon from '../../assets/icons/paymentMethods/visaIcon.svg'
import mastercardIcon from '../../assets/icons/paymentMethods/mastercardIcon.svg'
import paypalIcon from '../../assets/icons/paymentMethods/paypalIcon.svg'
import applepayIcon from '../../assets/icons/paymentMethods/applepayIcon.svg'
import googlepayIcon from '../../assets/icons/paymentMethods/googlepayIcon.svg'

export const footerData = [
  {
    id: 'company',
    title: 'COMPANY',
    links: [
      { label: 'About', href: '#' },
      { label: 'Features', href: '#' },
      { label: 'Works', href: '#' },
      { label: 'Career', href: '#' },
    ],
  },
  {
    id: 'help',
    title: 'HELP',
    links: [
      { label: 'Customer Support', href: '#' },
      { label: 'Delivery Details', href: '#' },
      { label: 'Terms & Conditions', href: '#' },
      { label: 'Privacy Policy', href: '#' },
    ],
  },
  {
    id: 'faq',
    title: 'FAQ',
    links: [
      { label: 'Account', href: '#' },
      { label: 'Manage Deliveries', href: '#' },
      { label: 'Orders', href: '#' },
      { label: 'Payments', href: '#' },
    ],
  },
  {
    id: 'resources',
    title: 'RESOURCES',
    links: [
      { label: 'Free eBooks', href: '#' },
      { label: 'Development Tutorial', href: '#' },
      { label: 'How to - Blog', href: '#' },
      { label: 'YouTube Playlist', href: '#' },
    ],
  },
]

export const socialLinks = [
  {
    name: 'Twitter',
    href: '#',
    icon: twitterIcon,
  },
  {
    name: 'Facebook',
    href: '#',
    icon: facebookIcon,
  },
  {
    name: 'Instagram',
    href: '#',
    icon: instagramIcon,
  },
  {
    name: 'GitHub',
    href: '#',
    icon: githubIcon,
  },
]

export const paymentMethods = [
  { alt: 'Visa', icon: visaIcon },
  { alt: 'Mastercard', icon: mastercardIcon },
  { alt: 'PayPal', icon: paypalIcon },
  { alt: 'Apple Pay', icon: applepayIcon },
  { alt: 'Google Pay', icon: googlepayIcon },
]
