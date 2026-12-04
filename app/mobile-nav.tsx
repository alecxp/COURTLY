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
        <nav>{items.map(([label,href,icon])=><Link key={href} href={href} onClick={()=>setOpen(false)} className={pathname===href?'active':''}><span className="mobile-drawer-icon">{icon === 'basketball' ? <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 12C3 6.5 7 2.8 12.2 2.8C17.3 2.8 21 6.8 21 12C21 17.4 17 21.2 11.8 21.2C6.7 21.2 2.7 17.2 3 12Z" stroke="currentColor" strokeWidth="1.25"/><path d="M3.4 11.2C5.7 6.2 11 4.1 15.8 6.1C18 7 20 8.6 21 10.6M4.5 16.1C8 12.5 13.1 8.9 20 6.8M9.3 21C14.1 19.5 17.4 15.3 17.6 10.8C17.7 8.2 19.1 6.1 22 6.5M3.5 11.2C7.2 8.9 12.7 8.5 19 10.1" stroke="currentColor" strokeWidth="1.05" strokeLinecap="round"/></svg> : icon}</span>{label}</Link>)}</nav>
        <Link href="/profile" className="mobile-drawer-profile" onClick={()=>setOpen(false)}>
          <span className="mobile-drawer-avatar">{nickname.trim().slice(0,2).toUpperCase()}</span>
          <span><b>{nickname}</b><small>{role}</small></span><i>↗</i>
        </Link>
        <button className="mobile-drawer-logout" onClick={exit}>↪ <span>Esci</span></button>
      </aside>
    </div>}
  </>;
}
