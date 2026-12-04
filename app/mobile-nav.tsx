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
        <nav>{items.map(([label,href,icon])=><Link key={href} href={href} onClick={()=>setOpen(false)} className={pathname===href?'active':''}><span className="mobile-drawer-icon">{icon === 'basketball' ? <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9.8" stroke="currentColor" strokeWidth="1.7"/><path d="M12 2.2V21.8M2.2 12H21.8M4.4 4.4C10.8 8.3 10.8 15.7 4.4 19.6M19.6 4.4C13.2 8.3 13.2 15.7 19.6 19.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg> : icon}</span>{label}</Link>)}</nav>
        <Link href="/profile" className="mobile-drawer-profile" onClick={()=>setOpen(false)}>
          <span className="mobile-drawer-avatar">{nickname.trim().slice(0,2).toUpperCase()}</span>
          <span><b>{nickname}</b><small>{role}</small></span><i>↗</i>
        </Link>
        <button className="mobile-drawer-logout" onClick={exit}>↪ <span>Esci</span></button>
      </aside>
    </div>}
  </>;
}
