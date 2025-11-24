export const matches = [
    {
        id: 1,
        opponent: 'FC Copenhagen',
        date: '2023-10-25',
        time: '19:00',
        venue: 'Right to Dream Park',
        price: 150,
        image: 'https://images.unsplash.com/photo-1522778119026-d647f0565c6a?q=80&w=2940&auto=format&fit=crop',
        category: 'Superliga'
    },
    {
        id: 2,
        opponent: 'Brøndby IF',
        date: '2023-11-05',
        time: '16:00',
        venue: 'Right to Dream Park',
        price: 180,
        image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?q=80&w=2940&auto=format&fit=crop',
        category: 'Superliga'
    },
    {
        id: 3,
        opponent: 'AGF',
        date: '2023-11-12',
        time: '14:00',
        venue: 'Right to Dream Park',
        price: 120,
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2936&auto=format&fit=crop',
        category: 'Superliga'
    }
];

export const myTickets = [
    {
        id: 'T-12345',
        matchId: 1,
        opponent: 'FC Copenhagen',
        date: '2023-10-25',
        time: '19:00',
        seat: 'Section A, Row 5, Seat 12',
        qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=FCN-TICKET-12345'
    }
];

export const rewards = [
    {
        id: 1,
        name: 'Signed Jersey',
        cost: 500,
        image: 'https://images.unsplash.com/photo-1577212017184-80e68a2139a7?q=80&w=2874&auto=format&fit=crop',
        type: 'physical'
    },
    {
        id: 2,
        name: 'VIP Lounge Access',
        cost: 300,
        image: 'https://images.unsplash.com/photo-1560439514-4e9645039924?q=80&w=2940&auto=format&fit=crop',
        type: 'experience'
    },
    {
        id: 3,
        name: 'Digital Badge: Hat Trick',
        cost: 100,
        image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=2874&auto=format&fit=crop',
        type: 'digital'
    }
];

export const userProfile = {
    name: 'Marcus Rashford',
    memberSince: '2019',
    points: 1250,
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2960&auto=format&fit=crop',
    level: 'Gold Tiger'
};

export const quests = [
    {
        id: 1,
        title: 'DHL Halftime Show',
        sponsor: 'DHL',
        sponsorLogo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/DHL_Logo.svg/2560px-DHL_Logo.svg.png',
        description: 'Participate in the halftime crossbar challenge.',
        reward: '500 PTS',
        status: 'active',
        progress: 0,
        image: 'https://images.unsplash.com/photo-1518605348400-4377310785a4?q=80&w=2934&auto=format&fit=crop'
    },
    {
        id: 2,
        title: 'Arbejdernes Landsbank Quiz',
        sponsor: 'Arbejdernes Landsbank',
        sponsorLogo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Arbejdernes_Landsbank_logo.svg/2560px-Arbejdernes_Landsbank_logo.svg.png',
        description: 'Test your knowledge about FCN history.',
        reward: 'Badge',
        status: 'completed',
        progress: 100,
        image: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?q=80&w=2940&auto=format&fit=crop'
    },
    {
        id: 3,
        title: 'Matchday Check-in',
        sponsor: 'FCN',
        sponsorLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/c/ce/FC_Nordsj%C3%A6lland_logo.svg/1200px-FC_Nordsj%C3%A6lland_logo.svg.png',
        description: 'Check in at Right to Dream Park.',
        reward: '50 PTS',
        status: 'active',
        progress: 0,
        image: 'https://images.unsplash.com/photo-1522778119026-d647f0565c6a?q=80&w=2940&auto=format&fit=crop'
    }
];
