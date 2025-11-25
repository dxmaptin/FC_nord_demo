'use client';

import { useLanguage } from '../context/LanguageContext';
import './StandingsSection.css';

const StandingsSection = () => {
    const { t } = useLanguage();
    const superliga = [
        { rank: 1, team: 'AGF', logo: '/assets/agf.png', k: 16, diff: '+15', p: 34 },
        { rank: 2, team: 'FCM', logo: '/assets/fc_midtjylland.png', k: 16, diff: '+21', p: 32 },
        { rank: 3, team: 'BIF', logo: '/assets/brondby_if.png', k: 16, diff: '+13', p: 31 },
        { rank: 4, team: 'FCK', logo: '/assets/fc_kobenhavn.png', k: 16, diff: '+8', p: 28 },
        { rank: 5, team: 'SJF', logo: '/assets/silkeborg_if.png', k: 16, diff: '+3', p: 25 },
        { rank: 6, team: 'VFF', logo: '/assets/viborg_ff.png', k: 16, diff: '+2', p: 22 },
        { rank: 7, team: 'FCN', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/c/ce/FC_Nordsj%C3%A6lland_logo.svg/1200px-FC_Nordsj%C3%A6lland_logo.svg.png', k: 16, diff: '-2', p: 21, highlight: true },
        { rank: 8, team: 'Randers FC', logo: '/assets/randers_fc.png', k: 15, diff: '-10', p: 19 },
        { rank: 9, team: 'VB', logo: '/assets/vejle_bk.png', k: 15, diff: '-5', p: 14 },
        { rank: 10, team: 'FC Fredericia', logo: '/assets/fc_fredericia.png', k: 15, diff: '-8', p: 12 },
    ];

    const aliga = [
        { rank: 1, team: 'HB Køge', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/8/8d/HB_K%C3%B8ge_logo.svg/1200px-HB_K%C3%B8ge_logo.svg.png', k: 14, diff: '+18', p: 32 },
        { rank: 2, team: 'Fortuna Hjørring', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/5/5e/Fortuna_Hj%C3%B8rring_logo.svg/1200px-Fortuna_Hj%C3%B8rring_logo.svg.png', k: 14, diff: '+20', p: 29 },
        { rank: 3, team: 'Brøndby IF', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Br%C3%B8ndby_IF_logo.svg/1200px-Br%C3%B8ndby_IF_logo.svg.png', k: 14, diff: '+10', p: 24 },
        { rank: 4, team: 'AGF', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/00/Aarhus_Gymnastikforening_logo.svg/1200px-Aarhus_Gymnastikforening_logo.svg.png', k: 14, diff: '+6', p: 24 },
        { rank: 5, team: 'FC Nordsjælland', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/c/ce/FC_Nordsj%C3%A6lland_logo.svg/1200px-FC_Nordsj%C3%A6lland_logo.svg.png', k: 14, diff: '+12', p: 21, highlight: true },
    ];

    const Table = ({ title, data }) => (
        <div className="standings-card">
            <div className="standings-header">
                <h3>{title}</h3>
            </div>
            <div className="standings-tabs">
                <button className="tab active">{t.standings.table}</button>
                <button className="tab">{t.standings.home}</button>
                <button className="tab">{t.standings.away}</button>
                <button className="tab">{t.standings.form}</button>
            </div>
            <div className="table-container">
                <table className="standings-table">
                    <thead>
                        <tr>
                            <th className="th-rank">{title}</th>
                            <th className="th-team"></th>
                            <th className="th-k">K</th>
                            <th className="th-diff">DIFF</th>
                            <th className="th-p">P</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row) => (
                            <tr key={row.rank} className={row.highlight ? 'highlight-row' : ''}>
                                <td className="td-rank">{row.rank}</td>
                                <td className="td-team">
                                    <div className="team-cell">
                                        <img src={row.logo} alt={row.team} />
                                        <span>{row.team}</span>
                                    </div>
                                </td>
                                <td className="td-k">{row.k}</td>
                                <td className="td-diff">{row.diff}</td>
                                <td className="td-p">{row.p}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    return (
        <section className="standings-section section-padding">
            <div className="container">
                <div className="standings-grid">
                    <Table title="3F Superligaen" data={superliga} />
                    <Table title="A-Liga" data={aliga} />
                </div>
            </div>
        </section>
    );
};

export default StandingsSection;
