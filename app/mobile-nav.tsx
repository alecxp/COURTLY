'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const items = [
  ['Panoramica','/dashboard','◈'],['Allenamenti','/trainings','▣'],['Squadra & membri','/teams','♟'],
  ['Area coach','/coach','◎'],['Pro Basket','/pro-basket','basketball'],['Partite','/games','basketball'],
  ['Calendario','/calendar','▦'],['Notifiche','/notifications','♧'],['Statistiche','/statistics','▥'],
  ['Le Prime Piume','/prime-piume','✦']
] as const;

export default function MobileNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [open,setOpen] = useState(false);
  const [nickname,setNickname] = useState('Giocatore');
  const [role,setRole] = useState('Giocatore');
  useEffect(() => {
    setNickname(localStorage.getItem('courtly_demo_nickname') || 'Giocatore');
    setRole(localStorage.getItem('courtly_demo_role') === 'coach' ? 'Coach' : 'Giocatore');
  },[pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown',close);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown',close); document.body.style.overflow = ''; };
  },[open]);
  if (pathname === '/') return null;
  const exit = () => {
    ['courtly_demo_nickname','courtly_demo_team_name','courtly_demo_role','courtly_shared_team_id'].forEach(key => localStorage.removeItem(key));
    setOpen(false); router.push('/');
  };
  return <>
    <button className="mobile-menu-trigger" type="button" aria-label="Apri menu" aria-expanded={open} onClick={()=>setOpen(true)}>
      <span/><span/><span/>
    </button>
    {open && <div className="mobile-drawer-layer">
      <button className="mobile-drawer-scrim" aria-label="Chiudi menu" onClick={()=>setOpen(false)}/>
      <aside className="mobile-drawer" aria-label="Menu di navigazione">
        <div className="mobile-drawer-head">
          <div className="brand"><span className="brand-mark">C</span> COURTLY</div>
          <button className="mobile-drawer-close" onClick={()=>setOpen(false)} aria-label="Chiudi menu">×</button>
        </div>
        <div className="mobile-drawer-team">PEACOX BASKET <span>STAGIONE 2026/27</span></div>
        <nav>{items.map(([label,href,icon])=><Link key={href} href={href} onClick={()=>setOpen(false)} className={pathname===href?'active':''}><span className="mobile-drawer-icon">{icon === 'basketball' ? <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.7"/><path d="M3.3 8.2c4.4.3 8.1 3.1 9.8 7.7M20.7 8.2c-4.4.3-8.1 3.1-9.8 7.7M12 2.8v18.4M2.8 12h18.4" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round"/></svg> : icon}</span>{label}</Link>)}</nav>
        <Link href="/profile" className="mobile-drawer-profile" onClick={()=>setOpen(false)}>
          <span className="mobile-drawer-avatar">{nickname.trim().slice(0,2).toUpperCase()}</span>
          <span><b>{nickname}</b><small>{role}</small></span><i>↗</i>
        </Link>
        <button className="mobile-drawer-logout" onClick={exit}>↪ <span>Esci</span></button>
      </aside>
    </div>}
  </>;
}
