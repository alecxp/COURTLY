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
        <nav>{items.map(([label,href,icon])=><Link key={href} href={href} onClick={()=>setOpen(false)} className={pathname===href?'active':''}><span className="mobile-drawer-icon">{icon === 'basketball' ? <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.8 11.8C3.2 6.3 7.6 2.6 13 2.9C18.2 3.2 21.4 7.1 20.8 12.4C20.2 17.8 16.1 21.3 10.8 20.8C5.9 20.4 2.6 16.7 2.8 11.8Z" stroke="currentColor" strokeWidth="1.05"/><path d="M4.1 9.7C6.4 4.9 11.6 3 16.2 5C17.9 5.8 19.4 7.1 20.4 8.8M5.2 15.9C8.9 11.4 14.5 7.6 20.4 5.9M10.1 20.7C14.9 19.2 17.9 15.5 18.2 11.1C18.4 8.5 19.6 6.8 21.7 6.6M3.5 11.2C7.7 8.5 13.3 7.8 19 9.5" stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round"/></svg> : icon}</span>{label}</Link>)}</nav>
        <Link href="/profile" className="mobile-drawer-profile" onClick={()=>setOpen(false)}>
          <span className="mobile-drawer-avatar">{nickname.trim().slice(0,2).toUpperCase()}</span>
          <span><b>{nickname}</b><small>{role}</small></span><i>↗</i>
        </Link>
        <button className="mobile-drawer-logout" onClick={exit}>↪ <span>Esci</span></button>
      </aside>
    </div>}
  </>;
}
