'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { navigation } from '@/lib/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="site-header"><div className="container nav-wrap">
    <Link href="/" className="brand" aria-label="TutorKhoj home"><Image src="/TutorKhoj Education Logo.png" alt="TutorKhoj" width={285} height={100}/></Link>
    <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}><span/><span/><span/></button>
    <nav className={open ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
      {navigation.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={pathname === item.href ? 'active' : ''}>{item.label}</Link>)}
      <Link href="/contact" className="nav-cta" onClick={() => setOpen(false)}>Let&apos;s Talk <span>↗</span></Link>
    </nav>
  </div></header>;
}
