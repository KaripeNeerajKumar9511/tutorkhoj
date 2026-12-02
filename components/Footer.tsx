import Link from 'next/link';
import Image from 'next/image';
import { navigation, products, site } from '@/lib/site';
export default function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-main">
    <div className="footer-brand"><Link href="/"><Image src="/TutorKhoj Education Logo.png" alt="TutorKhoj" width={285} height={100}/></Link><p>An Education Technology company developing innovative and scalable digital platforms across teacher discovery, education recruitment, examination preparation and professional skill development.</p><a className="footer-email" href="/contact">Get in touch <span>↗</span></a></div>
    <div className="footer-col"><h4>Explore</h4>{navigation.map(x=><Link key={x.href} href={x.href}>{x.label}</Link>)}</div>
    <div className="footer-col"><h4>Our Products</h4>{products.map(x=><a key={x.name} href={x.url} target="_blank" rel="noreferrer">{x.name} ↗</a>)}</div>
    <div className="footer-col"><h4>Legal</h4><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-and-conditions">Terms &amp; Conditions</Link><Link href="/disclaimer">Disclaimer</Link></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} TutorKhoj Private Limited. All Rights Reserved.</span><span>Building Digital Solutions for the Future of Education.</span></div></div></footer>;
}
