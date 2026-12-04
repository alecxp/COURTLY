'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
type Training = { id: string; title: string; date: string; time?: string; location?: string; responses?: Record<string, string> };
type Game = { id: string; opponent: string; date: string; time?: string; venue?: string; homeAway?: 'home'|'away'; responses?: Record<string, string> };
type Team = { name?: string; members?: { nickname: string; role: string }[] };
type EventItem = { id: string; type: string; date: string; time: string; title: string; place: string; responseType: 'presence'|'availability'; value?: string; kind: 'training'|'game' };
function BasketballMark({className=''}:{className?:string}) { return <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M53.5 3V61" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><path d="M53.5 8.5C45.5 8.8 37.2 9.2 30.5 13.2C22.5 18 17.4 25.8 16.3 34.2C15.3 42.2 19.2 49.2 25.4 52.4C32.5 56.1 43.8 56.3 53.5 56.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/><path d="M30.5 13.2C29.1 20.2 31.7 25.5 38 29.4C43.1 32.6 48.4 33.6 53.5 34.2M21.5 23.2C26.8 27.1 30.4 33.1 32.5 40.1C34 45.3 35.4 50.7 38.2 55.8M16.8 34.1C25.4 30.3 36.2 29.1 53.5 30.1M17.3 39.6C25.4 44.1 31.4 49.8 35.1 56.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M11.5 34.8C11.5 32.7 18.6 31 27.5 31C36.4 31 43.5 32.7 43.5 34.8C43.5 36.9 36.4 38.6 27.5 38.6C18.6 38.6 11.5 36.9 11.5 34.8Z" stroke="currentColor" strokeWidth="1.7"/><path d="M13.5 37.3C16 44.3 19.1 51.8 22.2 58.3C23.4 60.8 25.2 61.2 26.4 58.4L30.2 47.8L34.3 58.5C35.4 61.2 37.3 61.2 38.5 58.4L42 49.6M17.2 46.5L29.4 61M23.2 57.8L38.7 41.8M29.8 61L44.8 42.7M37.5 60.2L47.1 44.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>; }
function MenuBasketballIcon({className=''}:{className?:string}) { return <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="26.5" stroke="currentColor" strokeWidth="3.1"/><path d="M32 5.5V58.5M5.5 32H58.5M11.5 11.5C29 22 29 42 11.5 52.5M52.5 11.5C35 22 35 42 52.5 52.5" stroke="currentColor" strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round"/></svg>; }
const responseLabels: Record<string, string> = { present: 'Ci sarò', absent: 'Non ci sarò', available: 'Disponibile', unavailable: 'Non disponibile' };
const keys = { trainings: 'courtly-trainings-v1', games: 'courtly-games-v1', team: 'courtly-team-demo-v1' };
const dayLabel = (date: string) => new Date(`${date}T12:00:00`).toLocaleDateString('it-IT',{weekday:'short',day:'2-digit'}).toUpperCase();
export default function Dashboard() {
  const router = useRouter();
  const exit = () => { ['courtly_demo_nickname','courtly_demo_team_name','courtly_demo_role','courtly_shared_team_id'].forEach(key => localStorage.removeItem(key)); router.push('/'); };
  const [nickname,setNickname]=useState('Giocatore');
  const [teamName,setTeamName]=useState('La tua squadra');
  const [trainings,setTrainings]=useState<Training[]>([]);
  const [games,setGames]=useState<Game[]>([]);
  const [role,setRole]=useState<'coach'|'player'>('player');
  const [ready,setReady]=useState(false);
  useEffect(()=>{try{
    const n=localStorage.getItem('courtly_demo_nickname');if(n)setNickname(n);
    const r=localStorage.getItem('courtly_demo_role')==='coach'?'coach':'player';setRole(r);
    const t=localStorage.getItem(keys.trainings);if(t){const parsed=JSON.parse(t);if(Array.isArray(parsed))setTrainings(parsed)}
    const g=localStorage.getItem(keys.games);if(g){const parsed=JSON.parse(g);if(Array.isArray(parsed))setGames(parsed)}
    const tm=localStorage.getItem(keys.team);if(tm){const parsed=JSON.parse(tm);if(parsed?.name)setTeamName(parsed.name)}else{const entered=localStorage.getItem('courtly_demo_team_name');if(entered)setTeamName(entered)}
  }catch{}finally{setReady(true)}},[]);
  const events=useMemo<EventItem[]>(()=>[
    ...trainings.map(t=>({id:t.id,type:'ALLENAMENTO',date:t.date,time:t.time||'—',title:t.title,place:t.location||'Luogo da definire',responseType:'presence' as const,value:t.responses?.[nickname],kind:'training' as const})),
    ...games.map(g=>({id:g.id,type:'PARTITA',date:g.date,time:g.time||'—',title:`vs ${g.opponent}`,place:`${g.venue||'Luogo da definire'} · ${g.homeAway==='home'?'Casa':'Trasferta'}`,responseType:'availability' as const,value:g.responses?.[nickname],kind:'game' as const}))
  ].filter(e=>e.date && new Date(`${e.date}T23:59:59`).getTime() >= Date.now()).sort((a,b)=>a.date.localeCompare(b.date)),[trainings,games,nickname]);
  useEffect(() => { if (!ready) return; try { localStorage.setItem(keys.trainings, JSON.stringify(trainings)); localStorage.setItem(keys.games, JSON.stringify(games)); } catch {} }, [trainings, games, ready]);
  const pending=events.filter(e=>!e.value).length;
  const answered=events.filter(e=>e.value).length;
  const attendanceCount=events.filter(e=>e.value==='present'||e.value==='available').length;
  const answer=(event:EventItem,value:string)=>{
    if(event.kind==='training')setTrainings(prev=>prev.map(t=>t.id===event.id?{...t,responses:{...(t.responses||{}),[nickname]:value}}:t));
    else setGames(prev=>prev.map(g=>g.id===event.id?{...g,responses:{...(g.responses||{}),[nickname]:value}}:g));
  };
  const initials=nickname.trim().slice(0,2).toUpperCase()||'C';
  return <main className="shell"><aside className="sidebar"><div className="brand"><span className="brand-mark">C</span> COURTLY</div><div className="team-switch">{teamName} · Stagione 2026/27</div>
    <nav><Link className="active" href="/dashboard">◈ Panoramica</Link><Link href="/trainings">▣ Allenamenti</Link><Link href="/teams">♟ Squadra & membri</Link><Link href="/coach">◉ Area coach</Link><Link href="/pro-basket"><MenuBasketballIcon className="nav-basketball-icon"/> Pro Basket</Link><Link href="/games"><MenuBasketballIcon className="nav-basketball-icon"/> Partite</Link><Link href="/calendar">▦ Calendario</Link><Link href="/notifications">♧ Notifiche</Link><Link href="/statistics">▥ Statistiche</Link><Link href="/prime-piume">🪶 Le Prime Piume</Link></nav>
    <Link href="/profile" className="profile profile-link" aria-label="Apri il profilo personale" title="Apri profilo personale"><div className="avatar">{initials}</div><div><b>{nickname}</b><small>{role==='coach'?'Coach':'Giocatore'}</small></div><span className="profile-open-indicator" aria-hidden="true">↗</span></Link></aside>
    <section className="content"><header className="topbar"><span>Dashboard / {role==='coach'?'Coach':'Giocatore'}</span><div className="dashboard-top-actions"><Link href="/notifications" className="notification">♧ <b>Notifiche</b></Link><button type="button" className="exit-button" onClick={exit}>↪ Esci</button></div></header>
      <div className="welcome"><div><p className="eyebrow">SPOGLIATOIO {teamName.toUpperCase()}</p><h1>Pronto a scendere<br/>in campo, {nickname}?</h1><p className="muted">La tua settimana, la tua squadra, tutto sotto controllo.</p></div><div className="hero-ball"><BasketballMark /></div></div>
      <div className="stats"><div className="stat"><small>Risposte date</small><strong>{answered}<span> / {events.length}</span></strong><div className="progress"><i style={{width:`${events.length?Math.min(100,answered/events.length*100):0}%`}}/></div><label>Appuntamenti reali salvati localmente</label></div><div className="stat"><small>Presenze / disponibilità</small><strong>{attendanceCount}</strong><label className="orange">Risposte su questo dispositivo</label></div><div className="stat"><small>Da rispondere</small><strong>{pending}<span> eventi</span></strong><label className={pending?'orange':''}>{pending?'Non dimenticare di rispondere':'Tutto aggiornato'}</label></div></div>
      <div className="section-heading"><h2>Prossimi appuntamenti</h2><Link href="/calendar">Vedi calendario →</Link></div>
      {!ready ? <p className="muted">Caricamento…</p> : events.length === 0 ? <div className="events empty-state"><p>Nessun allenamento o partita salvato.</p><Link href="/trainings">Vai agli allenamenti →</Link></div> : <div className="events">{events.map(e => {
        const value = e.value;
        return <article className="event" key={`${e.kind}-${e.id}`}>
          <div className="date"><b>{e.date.slice(8,10)}</b><small>{dayLabel(e.date).split(' ')[0]}</small></div>
          <div className="event-info"><small className="tag">{e.type}</small><h3>{e.title}</h3><p>◷ {e.time} &nbsp; · &nbsp;⌖ {e.place}</p></div>
          <div className="event-action attendance-action">
            {value ? <span className={value === 'present' || value === 'available' ? 'present' : 'absent'}>{responseLabels[value] || value}</span> : <span className="pending">Da confermare</span>}
            {!value && <div className="attendance-buttons"><button onClick={() => answer(e, e.responseType === 'presence' ? 'present' : 'available')}>{e.responseType === 'presence' ? 'Ci sarò' : 'Disponibile'}</button><button className="decline" onClick={() => answer(e, e.responseType === 'presence' ? 'absent' : 'unavailable')}>{e.responseType === 'presence' ? 'Assente' : 'Non disponibile'}</button></div>}
            {value && <button className="btn-outline" onClick={() => answer(e, '')}>Modifica</button>}
          </div>
        </article>;
      })}</div>}
      <div className="section-heading"><h2>Il tuo spogliatoio</h2><Link href="/teams">Apri roster →</Link></div><div className="team-card"><div className="team-icon"><BasketballMark /></div><div><h3>{teamName}</h3><p>Il tuo team · Stagione 2026/27</p></div><Link href="/teams">Squadra ↗</Link></div><footer>COURTLY <span>PLAY TOGETHER.</span></footer>
    </section></main>;
}
